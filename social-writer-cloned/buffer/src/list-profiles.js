import 'dotenv/config';
import fetch from 'node-fetch';

const BUFFER_API = 'https://api.bufferapp.com/1';

async function listProfiles() {
  const token = process.env.BUFFER_ACCESS_TOKEN;

  if (!token) {
    console.error('Error: BUFFER_ACCESS_TOKEN not set in .env');
    console.log('\nTo get your access token:');
    console.log('1. Go to https://buffer.com/developers/apps');
    console.log('2. Create a new app (or use existing)');
    console.log('3. Copy your access token to .env');
    process.exit(1);
  }

  try {
    const response = await fetch(`${BUFFER_API}/profiles.json?access_token=${token}`);

    if (!response.ok) {
      const error = await response.text();
      console.error('Buffer API error:', error);
      process.exit(1);
    }

    const profiles = await response.json();

    console.log('\n=== Your Buffer Profiles ===\n');

    profiles.forEach(profile => {
      console.log(`${profile.service.toUpperCase()}: ${profile.formatted_username}`);
      console.log(`  Profile ID: ${profile.id}`);
      console.log(`  Posts in queue: ${profile.counts?.pending || 0}`);
      console.log('');
    });

    console.log('Add these IDs to your .env file:');
    console.log('');

    const linkedin = profiles.find(p => p.service === 'linkedin');
    const twitter = profiles.find(p => p.service === 'twitter');

    if (linkedin) {
      console.log(`BUFFER_LINKEDIN_PROFILE_ID=${linkedin.id}`);
    }
    if (twitter) {
      console.log(`BUFFER_TWITTER_PROFILE_ID=${twitter.id}`);
    }

  } catch (error) {
    console.error('Error fetching profiles:', error.message);
    process.exit(1);
  }
}

listProfiles();
