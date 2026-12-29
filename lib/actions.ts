'use server';

import { revalidatePath } from 'next/cache';

export async function revalidateBlogCache() {
  revalidatePath('/blog');
  revalidatePath('/blog/[slug]', 'page');
  revalidatePath('/blog/category/[slug]', 'page');
  revalidatePath('/sitemap.xml');
  revalidatePath('/feed.xml');
  return { success: true };
}
