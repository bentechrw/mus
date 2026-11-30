export type InquiryState =
  | { status: "idle" }
  | {
      status: "error";
      message?: string;
      fieldErrors?: Record<string, string[] | undefined>;
      values?: Record<string, string>;
    }
  | { status: "success"; reference: string; whatsappUrl: string; name: string };
