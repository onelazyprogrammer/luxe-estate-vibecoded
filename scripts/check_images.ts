import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

async function check() {
  const { data, error } = await supabase.from('properties').select('id, images');
  if (error) {
    console.error('Error fetching:', error);
    return;
  }
  
  if (data) {
    console.log(`Found ${data.length} properties.`);
    for (const p of data) {
      if (p.images) {
        let totalSize = 0;
        for (const img of p.images) {
           totalSize += img.length;
        }
        if (totalSize > 10000) {
           console.log(`Property ${p.id} has massive images array, total length: ${totalSize}. First img snippet: ${p.images[0].substring(0, 50)}...`);
        }
      }
    }
    console.log('Check complete.');
  }
}
check();
