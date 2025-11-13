"use client";

import * as React from "react";
import { CheckIcon, ChevronsUpDownIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type ComboboxProps<T> = {
  data: T[];
  value: string;
  onChange: (val: string) => void;
  valueKey: keyof T;
  labelKey: keyof T;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  width?: string;
  allowClear?: boolean;
};

export function Combobox<T>({
  data,
  value,
  onChange,
  valueKey,
  labelKey,
  placeholder = "Select option...",
  searchPlaceholder = "Search...",
  emptyMessage = "No data found.",
  width = "full",
  allowClear = true,
}: ComboboxProps<T>) {
  const [open, setOpen] = React.useState(false);

  const selected = data?.find?.((item) => String(item[valueKey]) === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={`justify-between w-[${width}]`}
        >
          {selected ? String(selected[labelKey]) : placeholder}

          {value && allowClear ? (
            <X
              className="ml-2 h-4 w-4 cursor-pointer opacity-70 hover:opacity-100"
              onClick={(e) => {
                e.stopPropagation();
                onChange("");
              }}
            />
          ) : (
            <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent className={`p-0 w-[${width}]`}>
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyMessage}</CommandEmpty>

            {allowClear && (
              <CommandGroup>
                <CommandItem
                  value="__clear__"
                  onSelect={() => {
                    onChange("");
                    setOpen(false);
                  }}
                >
                  <X className="mr-2 h-4 w-4 opacity-70" />
                  Clear selection
                </CommandItem>
              </CommandGroup>
            )}

            <CommandGroup>
              {data.map((item, index) => {
                const itemValue = String(item[valueKey]);
                const itemLabel = String(item[labelKey]);

                return (
                  <CommandItem
                    key={index}
                    value={itemLabel}
                    onSelect={() => {
                      onChange(itemValue);
                      setOpen(false);
                    }}
                  >
                    <CheckIcon
                      className={cn(
                        "mr-2 h-4 w-4",
                        value === itemValue ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {itemLabel}
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
