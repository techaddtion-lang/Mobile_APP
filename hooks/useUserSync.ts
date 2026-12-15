import { useUser } from "@clerk/expo";
import { useEffect } from "react";
import { useSupabase } from "./useSupabase";
import { useUserStore } from "../store/userStore";

export function useUserSync() {
  const { user } = useUser();
  const setIsAdmin = useUserStore((state) => state.setIsAdmin);
  const authSupabase = useSupabase();

  useEffect(() => {
    let active = true;

    const syncUser = async () => {
      setIsAdmin(false);

      if (!user) {
        return;
      }

      const { data, error } = await authSupabase
        .from("users")
        .select("is_admin")
        .eq("clerk_id", user.id)
        .maybeSingle();

      if (error) {
        console.error("Failed to look up user admin status:", error);
        return;
      }

      if (data) {
        if (active) {
          setIsAdmin(data.is_admin ?? false);
        }
        return;
      }

      const { data: newUser, error: insertError } = await authSupabase
        .from("users")
        .insert({
          clerk_id: user.id,
          email: user.emailAddresses[0]?.emailAddress,
          first_name: user.firstName,
          last_name: user.lastName,
          avatar_url: user.imageUrl,
        })
        .select("is_admin")
        .single();

      if (insertError) {
        console.error("Failed to create user record:", insertError);
        return;
      }

      if (active) {
        setIsAdmin(newUser?.is_admin ?? false);
      }
    };

    void syncUser();
    return () => {
      active = false;
    };
  }, [authSupabase, setIsAdmin, user]);
}
