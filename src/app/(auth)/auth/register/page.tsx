"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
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
import { Combobox } from "@/components/ui/shared/Combobox";
import GoogleCaptcha from "@/components/ui/shared/GoogleRecaptcha";
import { Textarea } from "@/components/ui/textarea";
import { useRegistration } from "@/features/auth/hooks";
import { registerFormSchema } from "@/features/auth/schema";
import { registerPayloadSchema } from "@/features/auth/types";
import { useAllCities } from "@/features/cities/hooks";
import { useAllCompanies } from "@/features/companies/hooks";
import { useAllCountries } from "@/features/countries/hooks";
import { useAllEmployees } from "@/features/employees/hooks";
import { useAllPositions } from "@/features/positions/hooks";
import { useAllProvinces } from "@/features/provincies/hooks";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

export default function RegisterPage() {
  const params = useSearchParams();
  const message = params.get("message");
  const { data: employees, isLoading: employeeLoading } = useAllEmployees();
  const { data: countries, isLoading: countryLoading } = useAllCountries();
  const { data: provinces, isLoading: provinceLoading } = useAllProvinces();
  const { data: cities, isLoading: cityLoading } = useAllCities();
  const { data: companies, isLoading: companyLoading } = useAllCompanies();
  const { data: positions, isLoading: positionLoading } = useAllPositions();

  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  useEffect(() => {
    if (message === "unauthorized") {
      toast.error("Anda harus login terlebih dahulu");
    }
  }, [message]);

  const form = useForm<z.infer<typeof registerFormSchema>>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      username: "",
      password: "",
      confirmPassword: "",
      name: "",
      email: "",
      phone: "",
      address: "",
      countryId: "",
      provinceId: "",
      cityId: "",
      employeeId: "",
      companyPositions: [
        {
          companyId: "",
          positionId: "",
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "companyPositions",
  });

  const registrationMutation = useRegistration();

  function onSubmit(values: z.infer<typeof registerFormSchema>) {
    const payload = registerPayloadSchema.parse(values);
    registrationMutation.mutate(payload);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card className="w-full md:w-lg">
          <CardHeader>
            <CardTitle>REGISTER</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <FormField
                control={form.control}
                name="employeeId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Employee</FormLabel>

                    {employeeLoading ? (
                      <div className="h-10 w-[200px] rounded-md bg-muted animate-pulse" />
                    ) : (
                      <Combobox
                        data={employees?.data ?? []}
                        value={field.value}
                        onChange={field.onChange}
                        valueKey="id"
                        labelKey="code"
                        placeholder="Select employee..."
                        searchPlaceholder="Search employee..."
                        allowClear
                      />
                    )}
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
                    <FormControl className="w-full">
                      <Input
                        className="w-full"
                        placeholder="Enter name"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl className="w-full">
                      <Input
                        className="w-full"
                        placeholder="Enter email address"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Username</FormLabel>
                    <FormControl className="w-full">
                      <Input
                        className="w-full"
                        placeholder="Enter username"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl className="w-full">
                      <Input
                        className="w-full"
                        placeholder="Enter phone"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="countryId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Country</FormLabel>

                    {countryLoading ? (
                      <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
                    ) : (
                      <Combobox
                        data={countries?.data ?? []}
                        value={field.value}
                        onChange={field.onChange}
                        valueKey="id"
                        labelKey="name"
                        placeholder="Select Country..."
                        searchPlaceholder="Search Country..."
                        allowClear
                      />
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="provinceId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Province</FormLabel>

                    {provinceLoading ? (
                      <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
                    ) : (
                      <Combobox
                        data={provinces?.data ?? []}
                        value={field.value}
                        onChange={field.onChange}
                        valueKey="id"
                        labelKey="name"
                        placeholder="Select privince..."
                        searchPlaceholder="Search privince..."
                        allowClear
                      />
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="cityId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>City</FormLabel>

                    {cityLoading ? (
                      <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
                    ) : (
                      <Combobox
                        data={cities?.data ?? []}
                        value={field.value}
                        onChange={field.onChange}
                        valueKey="id"
                        labelKey="name"
                        placeholder="Select city..."
                        searchPlaceholder="Search city..."
                        allowClear
                      />
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Address</FormLabel>
                  <FormControl className="w-full">
                    <Textarea
                      className="w-full"
                      placeholder="Enter address"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl className="w-full">
                      <Input
                        className="w-full"
                        type="password"
                        placeholder="Enter password"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirm Password</FormLabel>
                    <FormControl className="w-full">
                      <Input
                        className="w-full"
                        type="password"
                        placeholder="Enter confirm Password"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <h2 className="text-xl font-medium">Company & Position</h2>
            {fields.map((field, idx) => (
              <div
                className="flex flex-col md:flex-row gap-5 items-end"
                key={idx}
              >
                <div className="grow grid grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name={`companyPositions.${idx}.companyId`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company</FormLabel>

                        {companyLoading ? (
                          <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
                        ) : (
                          <Combobox
                            data={companies?.data ?? []}
                            value={field.value}
                            onChange={field.onChange}
                            valueKey="id"
                            labelKey="name"
                            placeholder="Select company..."
                            searchPlaceholder="Search company..."
                            allowClear
                          />
                        )}
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`companyPositions.${idx}.positionId`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Position</FormLabel>

                        {positionLoading ? (
                          <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
                        ) : (
                          <Combobox
                            data={positions?.data ?? []}
                            value={field.value}
                            onChange={field.onChange}
                            valueKey="id"
                            labelKey="name"
                            placeholder="Select position..."
                            searchPlaceholder="Search position..."
                            allowClear
                          />
                        )}
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                {idx > 0 && (
                  <Button
                    size="icon"
                    variant="destructive"
                    onClick={() => remove(idx)}
                  >
                    <X />
                  </Button>
                )}
              </div>
            ))}

            <Button
              type="button"
              variant="outline"
              onClick={() => append({ companyId: "", positionId: "" })}
            >
              Add New Company & Position
            </Button>

            <GoogleCaptcha onChange={(token) => setCaptchaToken(token)} />
          </CardContent>
          <CardFooter className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <Button
              type="submit"
              className="w-full"
              disabled={registrationMutation.isPending || !captchaToken}
            >
              {registrationMutation.isPending ? "Submitting..." : "Register"}
            </Button>

            <Button variant="outline" className="w-full" asChild>
              <Link href="/auth/login">Login</Link>
            </Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  );
}
