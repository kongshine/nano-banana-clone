import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What makes Nano Banana different from other AI image editors?",
    answer:
      "Nano Banana uses an advanced AI model that excels at character consistency and scene preservation. Unlike other tools, our model maintains the integrity of your original image while making precise edits based on natural language prompts.",
  },
  {
    question: "How does the image upload feature work?",
    answer:
      "Simply click the upload area in the editor, select your image (up to 50MB), and it will be ready for editing. You can then use text prompts to describe the changes you want to make. The AI will process your image while maintaining its core characteristics.",
  },
  {
    question: "Can I process multiple images at once?",
    answer:
      "Yes! Nano Banana supports batch processing, allowing you to edit multiple images simultaneously. This is perfect for creating consistent character sheets, product variations, or content series.",
  },
  {
    question: "What file formats are supported?",
    answer:
      "We support all common image formats including JPG, PNG, WebP, and HEIC. Maximum file size is 50MB per image.",
  },
  {
    question: "How long does it take to generate an edited image?",
    answer:
      "Most edits are completed in 5-15 seconds, depending on the complexity of your prompt and the size of your image. Our optimized infrastructure ensures fast processing times.",
  },
  {
    question: "Do I own the rights to the generated images?",
    answer:
      "Yes! You retain full ownership and commercial rights to all images you create with Nano Banana. Use them however you like for personal or commercial projects.",
  },
  {
    question: "Is there a free trial available?",
    answer:
      "Yes, new users get 10 free generations to try out Nano Banana. No credit card required. After that, you can choose from our flexible pricing plans.",
  },
  {
    question: "Can I use Nano Banana for commercial projects?",
    answer:
      "All our plans include commercial usage rights. Many businesses use Nano Banana for marketing materials, product photography, social media content, and more.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-20 bg-muted/30">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-foreground md:text-4xl">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Everything you need to know about Nano Banana
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-foreground">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
