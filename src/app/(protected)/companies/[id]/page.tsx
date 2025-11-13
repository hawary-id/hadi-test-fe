"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import {
  useGetCompanyById,
  useUpdateCompany,
} from "@/features/companies/hooks";

import { createCompanySchema } from "@/features/companies/schema";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

export default function EditCompanyPage() {
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading } = useGetCompanyById(id);

  const form = useForm<z.infer<typeof createCompanySchema>>({
    resolver: zodResolver(createCompanySchema),
    defaultValues: {
      code: "",
      name: "",
    },
  });

  useEffect(() => {
    if (data) {
      form.setValue("code", data.data.code);
      form.setValue("name", data.data.name);
    }
  }, [data, form]);

  const mutation = useUpdateCompany(id);
  function onSubmit(values: z.infer<typeof createCompanySchema>) {
    mutation.mutate(values);
  }

  return (
    <div className="flex items-center justify-center">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="w-1/4">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Edit Company</CardTitle>
              <CardDescription>ID: {id}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
              <FormField
                control={form.control}
                name="code"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Code</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter company code" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>

            <CardFooter className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="w-full" asChild>
                <Link href="/companies">Cancel</Link>
              </Button>

              <Button
                type="submit"
                disabled={mutation.isPending}
                className="w-full"
              >
                {mutation.isPending ? "Saving..." : "Save"}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </Form>
    </div>
  );
}
