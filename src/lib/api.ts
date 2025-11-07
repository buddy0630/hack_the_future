// In-memory mock API service to enable easy backend swap later

import { Issue, Comment, IssueCategory } from './types';
import { MOCK_ISSUES, MOCK_COMMENTS, CATEGORIES, DISTRICTS, calculateAttention } from './mock-data';

// Local in-memory copies to allow mutation without touching the constants
let issuesStore: Issue[] = [...MOCK_ISSUES.map(i => ({ ...i }))];
let commentsStore: { [issueId: string]: Comment[] } = Object.fromEntries(
	Object.entries(MOCK_COMMENTS).map(([k, v]) => [k, v.map(c => ({ ...c }))])
);

function delay(ms = 300) {
	return new Promise(resolve => setTimeout(resolve, ms));
}

export async function fetchIssues(): Promise<Issue[]> {
	await delay();
	return issuesStore
		.slice()
		.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export async function fetchIssueById(id: string): Promise<Issue | undefined> {
	await delay();
	return issuesStore.find(i => i.id === id);
}

export async function voteIssue(id: string, up: boolean): Promise<Issue | undefined> {
	await delay(200);
	const idx = issuesStore.findIndex(i => i.id === id);
	if (idx === -1) return undefined;
	const issue = issuesStore[idx];
	const newVoted = up ? !issue.hasVoted : issue.hasVoted ? false : false;
	const delta = newVoted ? 1 : issue.hasVoted ? -1 : 0;
	const updated: Issue = { ...issue, hasVoted: newVoted, votes: issue.votes + delta };
	issuesStore[idx] = updated;
	return updated;
}

export async function fetchCommentsByIssue(issueId: string): Promise<Comment[]> {
	await delay();
	return commentsStore[issueId]?.slice() ?? [];
}

export async function addComment(issueId: string, author: string, text: string): Promise<Comment> {
	await delay(150);
	const newComment: Comment = {
		id: `c${Date.now()}`,
		issueId,
		author,
		text,
		createdAt: new Date(),
	};
	commentsStore[issueId] = [...(commentsStore[issueId] ?? []), newComment];
	const idx = issuesStore.findIndex(i => i.id === issueId);
	if (idx !== -1) {
		issuesStore[idx] = { ...issuesStore[idx], commentCount: (issuesStore[idx].commentCount ?? 0) + 1, updatedAt: new Date() };
	}
	return newComment;
}

export async function createIssue(payload: Omit<Issue, 'id' | 'votes' | 'commentCount' | 'createdAt' | 'updatedAt' | 'statusHistory' | 'hasVoted'> & { tags?: string[] }): Promise<Issue> {
	await delay(400);
	const newIssue: Issue = {
		id: `${Math.max(0, ...issuesStore.map(i => Number(i.id) || 0)) + 1}`,
		title: payload.title,
		description: payload.description,
		category: payload.category,
		location: payload.location,
		district: payload.district,
		status: 'new',
		votes: 0,
		commentCount: 0,
		author: payload.author ?? 'Anonymous',
		createdAt: new Date(),
		updatedAt: new Date(),
		images: payload.images ?? [],
		tags: payload.tags ?? [],
		statusHistory: [{ status: 'new', date: new Date() }],
		hasVoted: false,
	};
	issuesStore = [newIssue, ...issuesStore];
	return newIssue;
}

export async function getTrendingIssues(limit = 3): Promise<Issue[]> {
	await delay();
	return issuesStore
		.slice()
		.sort((a, b) => calculateAttention(b) - calculateAttention(a))
		.slice(0, limit);
}

export async function getMetaStats(): Promise<{ totalIssues: number; inProcess: number; fixed: number; totalVotes: number; }>{
	await delay();
	return {
		totalIssues: issuesStore.length,
		inProcess: issuesStore.filter(i => i.status === 'in-process').length,
		fixed: issuesStore.filter(i => i.status === 'fixed').length,
		totalVotes: issuesStore.reduce((sum, i) => sum + i.votes, 0),
	};
}

export async function getCategories(): Promise<typeof CATEGORIES> {
	await delay(100);
	return CATEGORIES;
}

export async function getDistricts(): Promise<typeof DISTRICTS> {
	await delay(100);
	return DISTRICTS;
}

export function resetMockData() {
	issuesStore = [...MOCK_ISSUES.map(i => ({ ...i }))];
	commentsStore = Object.fromEntries(
		Object.entries(MOCK_COMMENTS).map(([k, v]) => [k, v.map(c => ({ ...c }))])
	);
}
