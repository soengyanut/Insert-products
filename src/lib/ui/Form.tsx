"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formSchema, FormSchema } from "../../app/Schemas/formSchema";
import { format, parse } from "date-fns";

import { Input } from "./input";
import { Button } from "./button";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "./select";
import { countries } from "../../app/utils/Countries";
import Flag from "react-flagkit";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Calendar } from "./calendar";
import { useState } from "react";
import { CalendarIcon, Globe } from "lucide-react";
import { PhoneInput } from "react-international-phone";
// import "react-international-phone/style.css";

export default function Form() {
  const [open, setOpen] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
    register,
    trigger,
  } = useForm({
    resolver: zodResolver(formSchema),
    mode: "onSubmit",
    reValidateMode: "onBlur",
    defaultValues: {
      phone: "",
      country: "",
    },
  });

  const onSubmit = (data: FormSchema) => {
    console.log("Form submitted:", data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 max-w-4xl mx-auto p-6 border rounded-lg"
    >
      {/* Name and Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-2">
            Name
          </label>
          <Input placeholder="Full name" {...register("name")} />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-2">
            Email
          </label>
          <Input placeholder="Email" {...register("email")} />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>
      </div>

      {/* Birth Date and Document */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="birthDate" className="block text-sm font-medium mb-2">
            Birth Date
          </label>
          <Controller
            control={control}
            name="birthDate"
            render={({ field }) => (
              <div>
                <Popover open={open} onOpenChange={setOpen}>
                  <PopoverTrigger asChild>
                    <div className="relative">
                      <Input
                        placeholder="MM/DD/YYYY"
                        value={
                          field.value ? format(field.value, "MM/dd/yyyy") : ""
                        }
                        readOnly
                        className="cursor-pointer pr-10"
                      />
                      <CalendarIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 size-3.5 text-gray-500 pointer-events-none" />
                    </div>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={(date) => {
                        field.onChange(date);
                        trigger("birthDate");
                      }}
                      disabled={(date) =>
                        date > new Date() || date < new Date("1900-01-01")
                      }
                    />
                  </PopoverContent>
                </Popover>
                {errors.birthDate && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.birthDate.message}
                  </p>
                )}
              </div>
            )}
          />
        </div>

        {/* Document */}
        <div>
          <label htmlFor="document" className="block text-sm font-medium mb-2">
            Document
          </label>
          <Input placeholder="00000000000" {...register("document")} />
          {errors.document && (
            <p className="text-red-500 text-sm mt-1">
              {errors.document.message}
            </p>
          )}
        </div>
      </div>

      {/* Address and Zip Code */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="address" className="block text-sm font-medium mb-2">
            Address
          </label>
          <Input placeholder="Address" {...register("address")} />
          {errors.address && (
            <p className="text-red-500 text-sm mt-1">
              {errors.address.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="zipCode" className="block text-sm font-medium mb-2">
            Zip Code
          </label>
          <Input placeholder="00000000" {...register("zipCode")} />
          {errors.zipCode && (
            <p className="text-red-500 text-sm mt-1">
              {errors.zipCode.message}
            </p>
          )}
        </div>
      </div>

      {/* Phone and Country */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium mb-2">
            Phone
          </label>
          <Controller
            control={control}
            name="phone"
            render={({ field }) => (
              <div>
                <PhoneInput
                  value={field.value || ""}
                  onChange={(phone) => {
                    field.onChange(phone);
                    trigger("phone");
                  }}
                  placeholder="Phone number"
                  defaultCountry="us"
                  preferredCountries={["br", "us", "pt"]}
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.phone.message}
                  </p>
                )}
              </div>
            )}
          />
        </div>

        <div>
          <Controller
            control={control}
            name="country"
            rules={{ required: true }}
            render={({ field }) => (
              <div>
                <label
                  htmlFor="country"
                  className="block text-sm font-medium mb-2"
                >
                  Country
                </label>
                <Select
                  value={field.value}
                  onValueChange={(value) => {
                    field.onChange(value); // update RHF
                    trigger("country"); // force validation
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country.value} value={country.value}>
                        <div className="flex items-center gap-2">
                          <Flag country={country.value.toUpperCase()} />
                          {country.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.country && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.country.message}
                  </p>
                )}
              </div>
            )}
          />
        </div>
      </div>

      {/* Button */}
      <Button type="submit" className="w-full">
        Submit
      </Button>
    </form>
  );
}
