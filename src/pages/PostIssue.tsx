import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form@7.55.0';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Card } from '../components/ui/card';
import { CATEGORIES, DISTRICTS } from '../lib/mock-data';
import { IssueCategory } from '../lib/types';
import { FileImage, CheckCircle, AlertCircle } from 'lucide-react';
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
		const tags = data.tags ? data.tags.split(',').map(t => t.trim()).filter(Boolean) : [];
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
		<div className="container mx-auto px-4 py-6 md:py-12">
			<div className="max-w-4xl mx-auto">
				<div className="mb-6 md:mb-8">
					<h1 className="text-neutral-900 mb-3">Post an Issue</h1>
					<p className="text-neutral-600 text-sm md:text-base">
						Help improve our community by reporting issues that need attention. Be clear, specific, and constructive.
					</p>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
					{/* Form */}
					<div className="lg:col-span-2">
						<form onSubmit={handleSubmit(onSubmit)} className="space-y-4 md:space-y-6">
							<Card className="p-4 md:p-6">
								<h2 className="text-neutral-900 mb-4 md:mb-6">Issue Details</h2>

								{/* Title */}
								<div className="space-y-2 mb-4 md:mb-6">
									<Label htmlFor="title" className="text-sm">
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
										<p id="title-error" className="text-red-600 flex items-center gap-1 text-sm">
											<AlertCircle className="h-3.5 w-3.5" />
											{errors.title.message}
										</p>
									)}
									<p className="text-neutral-500 text-xs">
										{formData.title.length}/150 characters
									</p>
								</div>

								{/* Description */}
								<div className="space-y-2 mb-4 md:mb-6">
									<Label htmlFor="description" className="text-sm">
										Description <span className="text-red-600">*</span>
									</Label>
									<Textarea
										id="description"
										placeholder="Provide detailed information about the issue. Include when you noticed it, how it affects the community, and any other relevant details."
										rows={6}
										{...register('description')}
										aria-invalid={errors.description ? 'true' : 'false'}
										aria-describedby={errors.description ? 'description-error' : undefined}
									/>
									{errors.description && (
										<p id="description-error" className="text-red-600 flex items-center gap-1 text-sm">
											<AlertCircle className="h-3.5 w-3.5" />
											{errors.description.message}
										</p>
									)}
									<p className="text-neutral-500 text-xs">
										{formData.description.length}/2000 characters
									</p>
								</div>

								{/* Category */}
								<div className="space-y-2 mb-4 md:mb-6">
									<Label htmlFor="category" className="text-sm">
										Category <span className="text-red-600">*</span>
									</Label>
									<Select
										value={formData.category}
										onValueChange={(value) => setValue('category', value as IssueCategory)}
									>
										<SelectTrigger id="category" aria-invalid={errors.category ? 'true' : 'false'}>
											<SelectValue placeholder="Select a category" />
										</SelectTrigger>
										<SelectContent>
											{CATEGORIES.map((cat) => (
												<SelectItem key={cat.value} value={cat.value}>
													{cat.icon} {cat.label}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
									{errors.category && (
										<p className="text-red-600 flex items-center gap-1 text-sm">
											<AlertCircle className="h-3.5 w-3.5" />
											{errors.category.message}
										</p>
									)}
								</div>

								{/* Location */}
								<div className="space-y-2 mb-4 md:mb-6">
									<Label htmlFor="location" className="text-sm">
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
										<p id="location-error" className="text-red-600 flex items-center gap-1 text-sm">
											<AlertCircle className="h-3.5 w-3.5" />
											{errors.location.message}
										</p>
									)}
								</div>

								{/* District */}
								<div className="space-y-2 mb-4 md:mb-6">
									<Label htmlFor="district" className="text-sm">
										District <span className="text-red-600">*</span>
									</Label>
									<Select
										value={formData.district}
										onValueChange={(value) => setValue('district', value)}
									>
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
										<p className="text-red-600 flex items-center gap-1 text-sm">
											<AlertCircle className="h-3.5 w-3.5" />
											{errors.district.message}
										</p>
									)}
								</div>

								{/* Tags */}
								<div className="space-y-2">
									<Label htmlFor="tags" className="text-sm">Tags (optional)</Label>
									<Input
										id="tags"
										placeholder="e.g., urgent, safety (comma separated)"
										{...register('tags')}
									/>
									<p className="text-neutral-500 text-xs">
										Add relevant tags to help others find your issue
									</p>
								</div>
							</Card>

							{/* Images */}
							<Card className="p-4 md:p-6">
								<h3 className="text-neutral-900 mb-4">Images (optional)</h3>
								<div className="border-2 border-dashed border-neutral-300 rounded-lg p-6 md:p-8 text-center hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer">
									<FileImage className="h-10 w-10 md:h-12 md:w-12 mx-auto mb-3 text-neutral-400" aria-hidden="true" />
									<p className="text-neutral-600 mb-2 text-sm">
										Click to upload or drag and drop
									</p>
									<p className="text-neutral-500 text-xs">
										PNG, JPG up to 5MB
									</p>
								</div>
							</Card>

							{/* Submit */}
							<div className="flex flex-col sm:flex-row gap-3">
								<Button
									type="submit"
									size="lg"
									disabled={isSubmitting}
									className="flex-1 bg-blue-600 hover:bg-blue-700"
								>
									{isSubmitting ? 'Posting...' : 'Post Issue'}
								</Button>
								<Button
									type="button"
									variant="outline"
									size="lg"
									onClick={() => setShowPreview(!showPreview)}
									className="sm:w-auto"
								>
									{showPreview ? 'Hide Preview' : 'Preview'}
								</Button>
							</div>
						</form>
					</div>

					{/* Guidelines */}
					<div className="space-y-4 md:space-y-6">
						<Card className="p-4 md:p-6 bg-blue-50 border-blue-200">
							<h3 className="text-neutral-900 mb-4">Posting Guidelines</h3>
							<ul className="space-y-3 text-neutral-700 text-sm">
								<li className="flex items-start gap-2">
									<CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
									<span>Be specific about the location and nature of the issue</span>
								</li>
								<li className="flex items-start gap-2">
									<CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
									<span>Use constructive language focused on solutions</span>
								</li>
								<li className="flex items-start gap-2">
									<CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
									<span>Include photos if possible to illustrate the issue</span>
								</li>
								<li className="flex items-start gap-2">
									<CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
									<span>Check if the issue has already been reported</span>
								</li>
								<li className="flex items-start gap-2">
									<CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
									<span>Avoid including personal information or attacking others</span>
								</li>
							</ul>
						</Card>

						{showPreview && formData.title && (
							<Card className="p-4 md:p-6">
								<h3 className="text-neutral-900 mb-4">Preview</h3>
								<div className="space-y-3">
									<h4 className="text-neutral-900">{formData.title || 'Your title here'}</h4>
									<p className="text-neutral-600 text-sm line-clamp-3">
										{formData.description || 'Your description here'}
									</p>
									{formData.category && (
										<div className="flex gap-2">
											<span className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-700 text-xs">
												{CATEGORIES.find((c) => c.value === formData.category)?.icon}{' '}
												{CATEGORIES.find((c) => c.value === formData.category)?.label}
											</span>
										</div>
									)}
									{formData.location && (
										<p className="text-neutral-600 text-sm">📍 {formData.location}</p>
									)}
								</div>
							</Card>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}