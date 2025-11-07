import { Link } from 'react-router-dom';
import { ArrowRight, Vote, MessageSquare, Eye, CheckCircle, Users, TrendingUp, Shield } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

export function About() {
  return (
    <div className="space-y-16">
      <section className="text-center">
        <h1 className="text-4xl font-semibold text-neutral-900">Empowering Communities Through Civic Engagement</h1>
        <p className="mx-auto mt-4 max-w-3xl text-neutral-600">
          Civic Voice is a platform that gives residents and youth a powerful voice to identify, discuss, and solve
          local issues. Together, we can make our community better.
        </p>
        <Button asChild size="lg" className="mt-6 gap-2">
          <Link to="/post">
            Get Started
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </Button>
      </section>

      <section className="space-y-8">
        <h2 className="text-center text-2xl font-semibold text-neutral-900">How It Works</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {howItWorks.map((step) => (
            <Card key={step.title} className="flex flex-col items-center gap-4 rounded-2xl border border-neutral-200 p-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <step.icon className="h-8 w-8" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-neutral-900">{step.title}</h3>
                <p className="mt-2 text-sm text-neutral-600">{step.copy}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-10">
        <h2 className="text-center text-2xl font-semibold text-neutral-900">Why Civic Voice?</h2>
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="flex gap-4">
              <feature.icon className="h-8 w-8 flex-shrink-0 text-blue-600" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-semibold text-neutral-900">{feature.title}</h3>
                <p className="mt-2 text-sm text-neutral-600">{feature.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="mx-auto max-w-3xl rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-neutral-900">Understanding Issue Priority</h2>
          <p className="mt-3 text-neutral-700">Our platform uses an "attention score" to surface the most important issues:</p>
          <div className="mt-6 space-y-4">
            <AttentionRow title="Votes" description="Each vote shows community support and helps issues gain visibility." />
            <AttentionRow
              title="Comments"
              description="Active discussions indicate engaged community members and important topics."
            />
            <AttentionRow
              title="Recency"
              description="Recent activity keeps current issues at the forefront while resolved items fade."
            />
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="mx-auto max-w-3xl rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-neutral-900">Moderation & Escalation</h2>
          <div className="mt-6 space-y-4 text-neutral-700">
            <p>
              <strong className="text-neutral-900">Community Guidelines:</strong> We expect all users to post
              constructively, avoid personal attacks, and focus on solutions. Reports are reviewed by moderators.
            </p>
            <p>
              <strong className="text-neutral-900">Authority Escalation:</strong> High-priority issues are shared with
              relevant city departments and officials. We work to ensure your voice reaches decision-makers.
            </p>
            <p>
              <strong className="text-neutral-900">Status Tracking:</strong> Each issue has a clear status (New, In
              Process, Fixed, Not Fixed) so you can follow progress and hold authorities accountable.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-3xl bg-gradient-to-br from-blue-600 to-blue-700 p-12 text-center text-white">
        <h2 className="text-3xl font-semibold">Ready to Make a Difference?</h2>
        <p className="mx-auto mt-3 max-w-2xl opacity-90">
          Join thousands of residents working together to improve our community. Your voice matters.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button asChild size="lg" variant="secondary">
            <Link to="/post">Post Your First Issue</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
            <Link to="/">Browse Issues</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

const howItWorks = [
  {
    title: '1. Identify',
    copy: 'Spot a problem in your community? Report it with details and photos.',
    icon: Eye,
  },
  {
    title: '2. Vote',
    copy: 'Community members vote on issues to show what matters most.',
    icon: Vote,
  },
  {
    title: '3. Discuss',
    copy: 'Comment, share insights, and collaborate on solutions.',
    icon: MessageSquare,
  },
  {
    title: '4. Resolve',
    copy: 'Issues gain visibility and get escalated to local authorities.',
    icon: CheckCircle,
  },
];

const features = [
  {
    title: 'Community-Driven',
    copy: 'Every voice matters. Residents and youth work together to identify and prioritize local needs.',
    icon: Users,
  },
  {
    title: 'Data-Driven',
    copy: 'Issues with the most votes and engagement surface to the top, ensuring real priorities are addressed.',
    icon: TrendingUp,
  },
  {
    title: 'Safe & Moderated',
    copy: 'We maintain community guidelines to ensure constructive, respectful dialogue.',
    icon: Shield,
  },
];

function AttentionRow({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-neutral-100 bg-neutral-50 p-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
        {title.charAt(0)}
      </div>
      <div>
        <h4 className="font-semibold text-neutral-900">{title}</h4>
        <p className="text-sm text-neutral-600">{description}</p>
      </div>
    </div>
  );
}
