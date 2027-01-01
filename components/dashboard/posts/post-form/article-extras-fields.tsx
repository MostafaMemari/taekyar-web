import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { FieldDraft } from "./types";

interface ArticleExtrasFieldsProps {
  fields: FieldDraft;
  onFieldChange: <K extends keyof FieldDraft>(key: K, value: FieldDraft[K]) => void;
}

const EXTRA_FIELDS = [
  { key: "quickSummary", label: "خلاصه سریع", hint: "در ابتدای مقاله و داده ساخت یافته استفاده می شود.", rows: 3 },
  { key: "coachTip", label: "نکته مربی", hint: "نکته عملی و کوتاه مربی برای اجرای بهتر.", rows: 3 },
  { key: "keyPoints", label: "نکته های کلیدی", hint: "هر نکته را در یک خط بنویسید.", rows: 5 },
  { key: "safetyNote", label: "هشدار ایمنی", hint: "خطر، درد یا شرایطی که تمرین باید متوقف شود.", rows: 3 },
  { key: "practicePlan", label: "تمرین پیشنهادی", hint: "تمرین کوتاه و قابل انجام؛ هر گام را در یک خط بنویسید.", rows: 5 },
] as const;

export function ArticleExtrasFields({ fields, onFieldChange }: ArticleExtrasFieldsProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-bold">بخش های کمکی مقاله</CardTitle>
        <p className="text-xs leading-5 text-muted-foreground">این بخش ها در صفحه مقاله با قالب جدا و خوانا نمایش داده می شوند. خالی گذاشتن هر بخش یعنی در سایت نشان داده نمی شود.</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {EXTRA_FIELDS.map((field) => (
          <div key={field.key} className="space-y-1.5">
            <Label htmlFor={`post-${field.key}`} className="text-[13px] font-bold">{field.label}</Label>
            <Textarea
              id={`post-${field.key}`}
              value={fields[field.key]}
              rows={field.rows}
              className="rounded-xl leading-7"
              onChange={(event) => onFieldChange(field.key, event.target.value)}
            />
            <p className="text-xs leading-5 text-muted-foreground">{field.hint}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
