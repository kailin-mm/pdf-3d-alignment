import * as fs from 'fs';
import * as path from 'path';
import pdfjs from 'pdfjs-dist';
import sharp from 'sharp';

// Set up PDF worker
pdfjs.GlobalWorkerOptions.workerSrc = require('pdfjs-dist/build/pdf.worker.min.js');

export interface ExtractedPage {
  pageNum: number;
  imagePath: string;
  width: number;
  height: number;
}

export class PDFExtractor {
  /**
   * Extract all pages from a PDF as images
   */
  static async extractPages(pdfPath: string, outputDir: string): Promise<ExtractedPage[]> {
    try {
      const pdfBuffer = fs.readFileSync(pdfPath);
      const pdf = await pdfjs.getDocument({ data: pdfBuffer }).promise;
      
      const pages: ExtractedPage[] = [];

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 2 }); // Higher scale for better quality

        const canvas = require('canvas').createCanvas(viewport.width, viewport.height);
        const context = canvas.getContext('2d');

        await page.render({
          canvasContext: context,
          viewport: viewport,
        }).promise;

        // Save page as image
        const imagePath = path.join(outputDir, `page-${i}.png`);
        const buffer = canvas.toBuffer('image/png');
        fs.writeFileSync(imagePath, buffer);

        pages.push({
          pageNum: i,
          imagePath: imagePath,
          width: viewport.width,
          height: viewport.height,
        });

        console.log(`✓ Extracted page ${i}/${pdf.numPages}`);
      }

      return pages;
    } catch (error) {
      console.error('PDF extraction error:', error);
      throw new Error(`Failed to extract PDF pages: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Extract text content from PDF (basic implementation)
   */
  static async extractText(pdfPath: string): Promise<string> {
    try {
      const pdfBuffer = fs.readFileSync(pdfPath);
      const pdf = await pdfjs.getDocument({ data: pdfBuffer }).promise;
      
      let text = '';

      for (let i = 1; i <= Math.min(pdf.numPages, 5); i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        
        content.items.forEach((item: any) => {
          if ('str' in item) {
            text += item.str + ' ';
          }
        });
        
        text += '\n---PAGE ' + i + '---\n';
      }

      return text;
    } catch (error) {
      console.error('Text extraction error:', error);
      throw new Error(`Failed to extract text from PDF: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}
