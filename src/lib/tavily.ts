import { SearchResult } from './types';

export async function searchWeb(query: string): Promise<string> {
  const apiKey = process.env.TAVILY_API_KEY;
  
  if (!apiKey) {
    console.error('Missing TAVILY_API_KEY');
    return "Web search is currently unavailable (Tavily key missing).";
  }

  try {
    const response = await fetch('https://api.tavily.com/search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        api_key: apiKey, 
        query: query,
        search_depth: "basic",
        include_answer: true,
        max_results: 5
      }),
    });

    const data = await response.json();
    
    if (!data.results || data.results.length === 0) {
      return "No relevant web results found (Tavily returned an empty set).";
    }

    const results: SearchResult[] = data.results.slice(0, 5).map((item: any) => ({
      title: item.title,
      link: item.url,
      snippet: item.content,
    }));

    return results
      .map(r => `Source: ${r.title}\nURL: ${r.link}\nSummary: ${r.snippet}`)
      .join('\n\n---\n\n');
  } catch (error) {
    console.error('Tavily search error:', error);
    return `Error occurred while searching the web via Tavily: ${error instanceof Error ? error.message : 'Unknown'}`;
  }
}
