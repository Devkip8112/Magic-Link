type MagicLinkRequest = {
    email: string;
    redirectUrl?: string;
  };
  
  type MagicLinkResponse = {
    magicLink: string;
    expiresAt?: string;
  };
  
  export async function generateMagicLink({
    email,
    redirectUrl,
  }: MagicLinkRequest): Promise<MagicLinkResponse> {
    try {
      const response = await fetch('/api/generate-magic-link', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, redirectUrl }),
      });
  
      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }
  
      const data: MagicLinkResponse = await response.json();
      return data;
    } catch (error) {
      console.error('Failed to generate magic link:', error);
      throw error;
    }
  }
  