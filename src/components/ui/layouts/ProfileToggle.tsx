"use client";

import { useLogout } from "@/features/auth/hooks";
import { Button } from "../button";

const ProfileToggle = () => {
  const logout = useLogout();
  return (
    <Button variant="destructive" onClick={logout}>
      Logout
    </Button>
  );
};

export default ProfileToggle;
