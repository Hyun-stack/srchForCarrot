import axios from 'axios';
import * as cheerio from 'cheerio';
import { CarrotItem, SearchResult } from '../types';

const DAANGN_BASE_URL = 'https://www.daangn.com';

export const searchItems = async (query: string): Promise<SearchResult> => {
  try {
    const url = `${DAANGN_BASE_URL}/search/${encodeURIComponent(query)}`;
    const response = await axios.get(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      },
    });

    const $ = cheerio.load(response.data);
    const items: CarrotItem[] = [];

    $('.flea-market-article').each((_, element) => {
      const link = $(element).find('a.flea-market-article-link').attr('href');
      const title = $(element).find('.article-title').text().trim();
      const price = $(element).find('.article-price').text().trim();
      const region = $(element).find('.article-region-name').text().trim();
      const imageUrl = $(element).find('.card-photo img').attr('src');
      const id = link?.split('/articles/')[1] || '';

      if (title && link) {
        items.push({
          id,
          title,
          price: price || '가격 없음',
          region,
          imageUrl: imageUrl || '',
          link: `${DAANGN_BASE_URL}${link}`,
        });
      }
    });

    return { items, hasMore: items.length > 0 };
  } catch (error) {
    console.error('Scraping error:', error);
    throw new Error('Failed to scrape data');
  }
};
