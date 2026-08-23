import type { CreateOrderRequest, CustomerInput, OrderItemInput } from "@/lib/types";

export type FieldErrors = Record<string, string>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function required(value: unknown, label: string) {
  if (typeof value !== "string" || value.trim().length === 0) {
    return `${label} is required.`;
  }

  return "";
}

export function validateCustomer(customer: Partial<CustomerInput> | undefined) {
  const errors: FieldErrors = {};

  if (!customer) {
    errors.form = "Customer details are required.";
    return errors;
  }

  const nameError = required(customer.name, "Full name");
  const emailError = required(customer.email, "Email");
  const phoneError = required(customer.phone, "Phone number");
  const addressError = required(customer.address, "Address");
  const cityError = required(customer.city, "City");
  const postalError = required(customer.postalCode, "Postal code");

  if (nameError) errors.name = nameError;
  if (emailError) errors.email = emailError;
  else if (!EMAIL_PATTERN.test(customer.email!.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (phoneError) errors.phone = phoneError;
  else if (customer.phone!.replace(/\D/g, "").length < 6) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (addressError) errors.address = addressError;
  if (cityError) errors.city = cityError;
  if (postalError) errors.postalCode = postalError;

  return errors;
}

export function validateOrderItems(items: OrderItemInput[] | undefined) {
  const errors: FieldErrors = {};

  if (!Array.isArray(items) || items.length === 0) {
    errors.items = "At least one product is required.";
    return errors;
  }

  items.forEach((item, index) => {
    if (!item?.productId || typeof item.productId !== "string") {
      errors[`items.${index}.productId`] = "Each item must include a product ID.";
    }

    if (!Number.isInteger(item?.quantity) || item.quantity <= 0) {
      errors[`items.${index}.quantity`] = "Quantity must be greater than 0.";
    }
  });

  return errors;
}

export function validateCreateOrderPayload(body: unknown): {
  data?: CreateOrderRequest;
  errors: FieldErrors;
} {
  if (!body || typeof body !== "object") {
    return { errors: { form: "Invalid request body." } };
  }

  const payload = body as Partial<CreateOrderRequest>;
  const customerErrors = validateCustomer(payload.customer);
  const itemErrors = validateOrderItems(payload.items);
  const errors = { ...customerErrors, ...itemErrors };

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  const customer = payload.customer as CustomerInput;

  return {
    data: {
      customer: {
        name: customer.name.trim(),
        email: customer.email.trim().toLowerCase(),
        phone: customer.phone.trim(),
        address: customer.address.trim(),
        city: customer.city.trim(),
        postalCode: customer.postalCode.trim(),
        note: customer.note?.trim() || "",
      },
      items: payload.items!.map((item) => ({
        productId: item.productId.trim(),
        quantity: item.quantity,
      })),
    },
    errors: {},
  };
}
