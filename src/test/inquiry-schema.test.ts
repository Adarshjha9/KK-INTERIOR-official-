import { describe, expect, it } from "vitest";

import {
  getEmailHref,
  getGoogleReviewHref,
  getInstagramHref,
  getPhoneHref,
  getWhatsAppHref,
  inquiryServiceOptions,
  reviewCards,
  services,
  siteConfig,
} from "@/config/siteConfig";
import { inquirySchema } from "@/lib/inquiry-schema";

describe("K.K Interiors website details", () => {
  it("keeps all twelve services and fourteen enquiry options without turnkey wording", () => {
    expect(services).toHaveLength(12);
    expect(inquiryServiceOptions).toHaveLength(14);
    expect(inquiryServiceOptions).toContain("Full Home Interior");
    expect(inquiryServiceOptions.join(" ").toLowerCase()).not.toContain("turnkey");
  });

  it("provides three testimonial cards for the slider", () => {
    expect(reviewCards).toHaveLength(3);
  });

  it("builds valid direct contact links from centralised config", () => {
    expect(getPhoneHref()).toBe("tel:+917827796064");
    expect(getWhatsAppHref()).toBe(
      `https://wa.me/917827796064?text=${encodeURIComponent(siteConfig.whatsappDefaultMessage)}`,
    );
    expect(getEmailHref()).toBe(
      "mailto:kkinterior.space@gmail.com?subject=Interior%20Design%20Inquiry",
    );
    expect(getInstagramHref()).toBe(
      "https://www.instagram.com/kkinterior.space?evlk=ZHhjM2o2N2lrMDB6",
    );
    expect(getGoogleReviewHref()).toBeNull();
  });

  it("accepts a complete enquiry with a valid phone number", () => {
    const result = inquirySchema.safeParse({
      fullName: "Aarav Sharma",
      phoneNumber: "+91 98765 43210",
      service: "Kitchen design",
      propertyType: "2BHK",
      message: "Please arrange a site visit.",
    });

    expect(result.success).toBe(true);
  });

  it("rejects malformed or too-short phone numbers", () => {
    const result = inquirySchema.safeParse({
      fullName: "Aarav Sharma",
      phoneNumber: "12345abc",
      service: "Kitchen design",
      propertyType: "2BHK",
      message: "",
    });

    expect(result.success).toBe(false);
  });
});
