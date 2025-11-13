import z from "zod";

export const loginSchema = z.object({
  username: z.string().min(3, "Username minimal 3 character"),
  password: z.string().min(6, "Password minimal 6 character"),
});

export const registerFormSchema = loginSchema
  .extend({
    email: z.email("Format email tidak valid").min(1, "Email is required"),
    confirmPassword: z.string().min(1, "Konfirmasi password wajib diisi"),
    name: z.string().min(1, "Nama wajib diisi"),
    phone: z.string().min(10, "Phone minimal 10 character"),
    address: z.string().min(1, "Alamat wajib diisi"),
    countryId: z.string().min(1, "Negara wajib diisi"),
    provinceId: z.string().min(1, "Provinsi wajib diisi"),
    cityId: z.string().min(1, "Kota wajib diisi"),
    employeeId: z.string().min(1, "Karyawan wajib diisi"),
    companyPositions: z.array(
      z.object({
        companyId: z.string().min(1, "Company is required"),
        positionId: z.string().min(1, "Position is required"),
      })
    ),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password tidak cocok",
    path: ["confirmPassword"],
  });
