
export const uploadToIPFS = async (content: string): Promise<string> => {
    // Mock IPFS upload or use a service like api/ipfs
    // In a real app, you might use Pinata SDK or fetch API to your backend
    // For now, we simulate a hash
    console.log('Uploading to IPFS:', content);

    // Example integration (commented out)
    /*
    const res = await fetch('/api/ipfs/upload', {
      method: 'POST',
      body: JSON.stringify({ content }),
      headers: { 'Content-Type': 'application/json' }
    });
    const data = await res.json();
    return data.ipfsHash;
    */

    return `QmMockHash${Date.now()}`;
};

export const fetchFromIPFS = async (hash: string): Promise<string> => {
    console.log('Fetching from IPFS:', hash);
    // Example integration
    // const res = await fetch(`https://gateway.pinata.cloud/ipfs/${hash}`);
    // return await res.text();

    return "Mock content from IPFS";
};
