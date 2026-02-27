import React, { useRef, useState } from "react";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { checkOutAction } from "@/actions/cartActions";

export default function CheckOutSession({ cartId }: { cartId: string }) {
  const city = useRef<null | HTMLInputElement>(null);
  const details = useRef<null | HTMLInputElement>(null);
  const phone = useRef<null | HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);

  async function checkout() {
    try {
      setLoading(true);

      const shippingAddress = {
        city: city?.current?.value || "",
        details: details?.current?.value || "",
        phone: phone?.current?.value || "",
      };

      const response = await checkOutAction(cartId, shippingAddress);

      if (response.status === "success") {
        window.location.href = response.session.url;
      } else {
        console.error("Checkout error:", response.message);
      }
    } catch (error) {
      console.error("Checkout failed:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Dialog>
        <DialogTrigger asChild>
          <Button className="w-full mt-8 bg-gradient-to-r from-purple-600 to-pink-600">
            Checkout
          </Button>
        </DialogTrigger>

        <DialogContent className="sm:max-w-sm bg-white text-black">
          <DialogHeader>
            <DialogTitle className="text-black">
              Add Shipping Address
            </DialogTitle>
            <DialogDescription className="text-gray-600">
              Please, Add your Shipping Address
            </DialogDescription>
          </DialogHeader>

          <FieldGroup>
            <Field>
              <Label htmlFor="city" className="text-black">
                City
              </Label>
              <Input
                ref={city}
                id="city"
                name="city"
                defaultValue="Cairo"
                className="text-black bg-white"
              />
            </Field>

            <Field>
              <Label htmlFor="details" className="text-black">
                Details
              </Label>
              <Input
                ref={details}
                id="details"
                name="details"
                defaultValue="maadi"
                className="text-black bg-white"
              />
            </Field>

            <Field>
              <Label htmlFor="phone" className="text-black">
                Phone
              </Label>
              <Input
                ref={phone}
                id="phone"
                name="phone"
                defaultValue="01287437472"
                className="text-black bg-white"
              />
            </Field>
          </FieldGroup>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" disabled={loading}>
                Cancel
              </Button>
            </DialogClose>

            <Button
              type="button"
              onClick={checkout}
              disabled={loading}
              className="min-w-[120px]"
            >
              {loading ? "Processing..." : "Save changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}



 