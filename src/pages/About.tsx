import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ArrowRight, Vote, MessageSquare, Eye, CheckCircle, Users, TrendingUp, Shield } from 'lucide-react';

export function About() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-neutral-900 mb-6">
          Empowering Communities Through Civic Engagement
        </h1>
        <p className="text-neutral-600 mb-8">
          Civic Voice is a platform that gives residents and youth a powerful voice to identify, discuss, and solve local issues. Together, we can make our community better.
        </p>
        <Button asChild size="lg" className="gap-2">
          <Link to="/post">
            Get Started
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </Button>
      </div>

      {/* How It Works */}
      <section className="mb-16">
        <h2 className="text-neutral-900 text-center mb-12">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6 text-center">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Eye className="h-8 w-8 text-blue-600" aria-hidden="true" />
            </div>
            <h3 className="text-neutral-900 mb-2">1. Identify</h3>
            <p className="text-neutral-600">
              Spot a problem in your community? Report it with details and photos.
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Vote className="h-8 w-8 text-blue-600" aria-hidden="true" />
            </div>
            <h3 className="text-neutral-900 mb-2">2. Vote</h3>
            <p className="text-neutral-600">
              Community members vote on issues to show what matters most.
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="h-8 w-8 text-blue-600" aria-hidden="true" />
            </div>
            <h3 className="text-neutral-900 mb-2">3. Discuss</h3>
            <p className="text-neutral-600">
              Comment, share insights, and collaborate on solutions.
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-blue-600" aria-hidden="true" />
            </div>
            <h3 className="text-neutral-900 mb-2">4. Resolve</h3>
            <p className="text-neutral-600">
              Issues gain visibility and get escalated to local authorities.
            </p>
          </Card>
        </div>
      </section>

      {/* Key Features */}
      <section className="mb-16 bg-gradient-to-br from-blue-50 to-white rounded-xl border border-blue-200 p-8 md:p-12">
        <h2 className="text-neutral-900 text-center mb-12">Why Civic Voice?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <Users className="h-8 w-8 text-blue-600" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-neutral-900 mb-2">Community-Driven</h3>
              <p className="text-neutral-600">
                Every voice matters. Residents and youth work together to identify and prioritize local needs.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <TrendingUp className="h-8 w-8 text-blue-600" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-neutral-900 mb-2">Data-Driven</h3>
              <p className="text-neutral-600">
                Issues with the most votes and engagement surface to the top, ensuring real priorities are addressed.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <Shield className="h-8 w-8 text-blue-600" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-neutral-900 mb-2">Safe & Moderated</h3>
              <p className="text-neutral-600">
                We maintain community guidelines to ensure constructive, respectful dialogue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Voting & Attention Model */}
      <section className="mb-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-neutral-900 mb-6">Understanding Issue Priority</h2>
          <Card className="p-8">
            <p className="text-neutral-700 mb-6">
              Our platform uses an "attention score" to surface the most important issues:
            </p>
            <div className="space-y-4 text-neutral-700">
              <div className="flex items-start gap-3">
                <div className="bg-blue-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-blue-600">↑</span>
                </div>
                <div>
                  <h4 className="text-neutral-900 mb-1">Votes</h4>
                  <p className="text-neutral-600">
                    Each vote shows community support and helps issues gain visibility.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-blue-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-blue-600">💬</span>
                </div>
                <div>
                  <h4 className="text-neutral-900 mb-1">Comments</h4>
                  <p className="text-neutral-600">
                    Active discussions indicate engaged community members and important topics.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-blue-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-blue-600">⏱️</span>
                </div>
                <div>
                  <h4 className="text-neutral-900 mb-1">Recency</h4>
                  <p className="text-neutral-600">
                    Recent activity keeps current issues at the forefront while older resolved issues naturally fade.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Moderation & Escalation */}
      <section className="mb-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-neutral-900 mb-6">Moderation & Escalation</h2>
          <Card className="p-8 space-y-4 text-neutral-700">
            <p>
              <strong className="text-neutral-900">Community Guidelines:</strong> We expect all users to post constructively, avoid personal attacks, and focus on solutions. Reports are reviewed by moderators.
            </p>
            <p>
              <strong className="text-neutral-900">Authority Escalation:</strong> High-priority issues are shared with relevant city departments and officials. We work to ensure your voice reaches decision-makers.
            </p>
            <p>
              <strong className="text-neutral-900">Status Tracking:</strong> Each issue has a clear status (New, In Process, Fixed, Not Fixed) so you can follow progress and hold authorities accountable.
            </p>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl p-12">
        <h2 className="mb-4">Ready to Make a Difference?</h2>
        <p className="mb-8 max-w-2xl mx-auto opacity-90">
          Join thousands of residents working together to improve our community. Your voice matters.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" variant="secondary">
            <Link to="/post">Post Your First Issue</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white/10">
            <Link to="/">Browse Issues</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
