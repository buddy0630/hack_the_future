import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form@7.55.0';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { FileImage, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Card } from '../components/ui/card';
import { CATEGORIES, DISTRICTS } from '../lib/mock-data';
import { IssueCategory } from '../lib/types';
import { toast } from 'sonner@2.0.3';
import { createIssue } from '../lib/api';

const issueSchema = z.object({
  title: z.string().min(10, 'Title must be at least 10 characters').max(150, 'Title is too long'),
  description: z.string().min(50, 'Description must be at least 50 characters').max(2000, 'Description is too long'),
  category: z.string().min(1, 'Please select a category'),
  location: z.string().min(5, 'Please provide a specific location'),
  district: z.string().min(1, 'Please select a district'),
  tags: z.string().optional(),
});

type IssueFormData = z.infer<typeof issueSchema>;

export function PostIssue() {
  const navigate = useNavigate();
  const [showPreview, setShowPreview] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<IssueFormData>({
    resolver: zodResolver(issueSchema),
    defaultValues: {
      title: '',
      description: '',
      category: '',
      location: '',
      district: '',
      tags: '',
    },
  });

  const formData = watch();

  const onSubmit = async (data: IssueFormData) => {
    const tags = data.tags ? data.tags.split(',').map((t) => t.trim()).filter(Boolean) : [];
    const created = await createIssue({
      title: data.title,
      description: data.description,
      category: data.category as IssueCategory,
      location: data.location,
      district: data.district,
      author: 'You',
      images: [],
      tags,
    });

    toast.success('Issue posted successfully!', {
      description: 'Your issue is now visible to the community.',
    });

    navigate(`/issue/${created.id}`);
  };

  return (
    <div className="space-y-10">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-semibold text-neutral-900">Post an Issue</h1>
        <p className="mt-2 text-neutral-600">
          Help improve our community by reporting issues that need attention. Be clear, specific, and constructive.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <Card className="p-6 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">
                  Title <span className="text-red-600">*</span>
                </Label>
                <Input
                  id="title"
                  placeholder="e.g., Broken streetlight at Main St and 5th Ave"
                  {...register('title')}
                  aria-invalid={errors.title ? 'true' : 'false'}
                  aria-describedby={errors.title ? 'title-error' : undefined}
                />
                {errors.title && (
                  <p id="title-error" className="flex items-center gap-1 text-sm text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.title.message}
                  </p>
                )}
                <p className="text-xs text-neutral-500">{formData.title.length}/150 characters</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">
                  Description <span className="text-red-600">*</span>
                </Label>
                <Textarea
                  id="description"
                  rows={6}
                  placeholder="Provide detailed information about the issue. Include when you noticed it, how it affects the community, and any other relevant details."
                  {...register('description')}
                  aria-invalid={errors.description ? 'true' : 'false'}
                  aria-describedby={errors.description ? 'description-error' : undefined}
                />
                {errors.description && (
                  <p id="description-error" className="flex items-center gap-1 text-sm text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.description.message}
                  </p>
                )}
                <p className="text-xs text-neutral-500">{formData.description.length}/2000 characters</p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="category">
                    Category <span className="text-red-600">*</span>
                  </Label>
                  <Select value={formData.category} onValueChange={(value) => setValue('category', value as IssueCategory)}>
                    <SelectTrigger id="category" aria-invalid={errors.category ? 'true' : 'false'}>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.category && (
                    <p className="flex items-center gap-1 text-sm text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.category.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="district">
                    District <span className="text-red-600">*</span>
                  </Label>
                  <Select value={formData.district} onValueChange={(value) => setValue('district', value)}>
                    <SelectTrigger id="district" aria-invalid={errors.district ? 'true' : 'false'}>
                      <SelectValue placeholder="Select a district" />
                    </SelectTrigger>
                    <SelectContent>
                      {DISTRICTS.map((district) => (
                        <SelectItem key={district} value={district}>
                          {district}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.district && (
                    <p className="flex items-center gap-1 text-sm text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.district.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">
                  Location <span className="text-red-600">*</span>
                </Label>
                <Input
                  id="location"
                  placeholder="e.g., Main St & 5th Ave, near the library"
                  {...register('location')}
                  aria-invalid={errors.location ? 'true' : 'false'}
                  aria-describedby={errors.location ? 'location-error' : undefined}
                />
                {errors.location && (
                  <p id="location-error" className="flex items-center gap-1 text-sm text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.location.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags">Tags (optional)</Label>
                <Input id="tags" placeholder="e.g., urgent, safety (comma separated)" {...register('tags')} />
                <p className="text-xs text-neutral-500">Add relevant tags to help others find your issue.</p>
              </div>
            </Card>

            <Card className="p-6 space-y-3">
              <h3 className="text-lg font-semibold text-neutral-900">Images (optional)</h3>
              <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-neutral-300 px-6 py-10 text-center hover:border-blue-400 hover:bg-blue-50">
                <FileImage className="h-12 w-12 text-neutral-400" aria-hidden="true" />
                <p className="mt-3 text-sm text-neutral-700">Click to upload or drag and drop</p>
                <p className="text-xs text-neutral-500">PNG, JPG up to 5MB</p>
              </div>
            </Card>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="flex-1 rounded-lg bg-blue-600 text-base font-semibold hover:bg-blue-700"
              >
                {isSubmitting ? 'Posting…' : 'Post Issue'}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => setShowPreview((prev) => !prev)}
                className="rounded-lg text-base font-semibold"
              >
                {showPreview ? 'Hide Preview' : 'Preview'}
              </Button>
            </div>
          </form>

          {showPreview && formData.title && (
            <Card className="p-6 space-y-3">
              <h3 className="text-lg font-semibold text-neutral-900">Preview</h3>
              <h4 className="text-xl font-semibold text-neutral-900">{formData.title}</h4>
              <p className="text-sm text-neutral-600 line-clamp-3">{formData.description}</p>
              {formData.category && (
                <span className="inline-flex rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold uppercase text-neutral-700">
                  {CATEGORIES.find((c) => c.value === formData.category)?.label}
                </span>
              )}
              {formData.location && <p className="text-sm text-neutral-600">{formData.location}</p>}
            </Card>
          )}
        </div>

        <div className="space-y-6 lg:col-span-4">
          <Card className="border-blue-200 bg-blue-50 p-6">
            <h3 className="text-lg font-semibold text-neutral-900">Posting Guidelines</h3>
            <ul className="mt-5 space-y-3 text-sm text-neutral-700">
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 text-green-600" aria-hidden="true" />
                Be specific about the location and nature of the issue.
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 text-green-600" aria-hidden="true" />
                Use constructive language focused on solutions.
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 text-green-600" aria-hidden="true" />
                Include photos if possible to illustrate the issue.
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 text-green-600" aria-hidden="true" />
                Check if the issue has already been reported.
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 text-green-600" aria-hidden="true" />
                Avoid personal information or attacking others.
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
