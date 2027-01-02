import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle, Image as ImageIcon } from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

type DeliveryAttempt = {
  id: string;
  attemptNumber: number;
  status: "SUCCESS" | "FAILED" | "PENDING";
  failureReason?: string | null;
  notes?: string | null;
  proofImageUrl?: string | null;
  attemptedAt: string;
  deliveredAt?: string | null;
  courierProfile: {
    user: {
      firstName: string;
      lastName: string;
    };
  };
};

interface DeliveryAttemptsProps {
  attempts: DeliveryAttempt[];
}

export function DeliveryAttempts({ attempts }: DeliveryAttemptsProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  if (!attempts || attempts.length === 0) {
    return null;
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Delivery History</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {attempts.map((attempt) => (
            <div
              key={attempt.id}
              className="flex gap-4 p-4 rounded-lg border bg-card"
            >
              <div className="flex-shrink-0">
                {attempt.status === "SUCCESS" ? (
                  <CheckCircle className="size-6 text-emerald-500" />
                ) : attempt.status === "FAILED" ? (
                  <XCircle className="size-6 text-destructive" />
                ) : (
                  <div className="size-6 rounded-full border-2 border-muted-foreground" />
                )}
              </div>

              <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium">
                      Attempt #{attempt.attemptNumber}
                      {attempt.status === "SUCCESS" && " - Delivered"}
                      {attempt.status === "FAILED" && " - Failed"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      By {attempt.courierProfile.user.firstName}{" "}
                      {attempt.courierProfile.user.lastName}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground whitespace-nowrap">
                    {formatDateTime(
                      attempt.deliveredAt || attempt.attemptedAt
                    )}
                  </p>
                </div>

                {attempt.failureReason && (
                  <p className="text-sm text-destructive">
                    Reason: {attempt.failureReason.replace(/_/g, " ").toLowerCase()}
                  </p>
                )}

                {attempt.notes && (
                  <p className="text-sm text-muted-foreground">
                    Note: {attempt.notes}
                  </p>
                )}

                {attempt.proofImageUrl && (
                  <button
                    onClick={() => setSelectedImage(attempt.proofImageUrl!)}
                    className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    <ImageIcon className="size-4" />
                    View delivery proof
                  </button>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Image Preview Dialog */}
      <Dialog open={!!selectedImage} onOpenChange={(open) => !open && setSelectedImage(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Delivery Proof</DialogTitle>
          </DialogHeader>
          {selectedImage && (
            <div className="relative w-full h-[500px]">
              <Image
                src={selectedImage}
                alt="Delivery proof"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
