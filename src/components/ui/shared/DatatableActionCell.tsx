"use client";

import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { MoreHorizontal } from "lucide-react";
import { UseMutationOptions } from "@tanstack/react-query";

type Props = {
  id: string;
  label: string;
  editUrl?: string;
  useDeleteHook: () => {
    mutate: (
      id: string,
      opt?: UseMutationOptions<{ success: boolean }, Error, string, unknown>
    ) => void;
    isPending?: boolean;
  };
};

export function DataTableActionCell({
  id,
  label,
  editUrl,
  useDeleteHook,
}: Props) {
  const deleteMutation = useDeleteHook();

  return (
    <AlertDialog>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuSeparator />

          {editUrl && (
            <DropdownMenuItem asChild>
              <Link href={editUrl}>Edit</Link>
            </DropdownMenuItem>
          )}

          <AlertDialogTrigger asChild>
            <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
          </AlertDialogTrigger>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete {label}</AlertDialogTitle>
          <AlertDialogDescription>
            Apakah kamu yakin ingin menghapus {label}? Tindakan ini tidak dapat
            dibatalkan.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleteMutation.isPending}>
            Batal
          </AlertDialogCancel>

          <AlertDialogAction
            className="bg-destructive hover:bg-destructive/70"
            disabled={deleteMutation.isPending}
            onClick={() =>
              deleteMutation.mutate(id, {
                onSuccess: () => toast.success(`${label} deleted`),
                onError: (err: unknown) => {
                  const message =
                    err instanceof Error ? err.message : "Delete failed";

                  toast.error(message);
                },
              })
            }
          >
            Hapus
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
