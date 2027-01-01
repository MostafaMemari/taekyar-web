"use client";

import { Trash2 } from "lucide-react";

import { ConfirmDialog } from "@/components/dashboard/shared/confirm-dialog";
import {
  ROW_ACTION_DESTRUCTIVE_CLASS,
  RowActionButton,
} from "@/components/dashboard/shared/row-action-button";
import { TECHNIQUE_LABELS } from "@/data/dashboard/ui";
import { toast } from "@/hooks/use-toast";
import { deleteTechnique } from "@/lib/admin-actions";

export function DeleteTechniqueButton({ id }: { id: number }) {
  return (
    <ConfirmDialog
      destructive
      title={TECHNIQUE_LABELS.deleteTitle}
      description={TECHNIQUE_LABELS.deleteConfirm}
      confirmLabel={TECHNIQUE_LABELS.delete}
      onConfirm={async () => {
        const result = await deleteTechnique(id);
        toast(
          result.ok
            ? { tone: "success", title: TECHNIQUE_LABELS.deleted }
            : { tone: "error", title: TECHNIQUE_LABELS.deleteError },
        );
        return result.ok;
      }}
      trigger={
        <RowActionButton
          aria-label={TECHNIQUE_LABELS.delete}
          title={TECHNIQUE_LABELS.delete}
          className={ROW_ACTION_DESTRUCTIVE_CLASS}
        >
          <Trash2 className="size-4" aria-hidden="true" />
        </RowActionButton>
      }
    />
  );
}
