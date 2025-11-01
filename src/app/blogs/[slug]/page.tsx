import { notFound } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Calendar, Clock, User } from "lucide-react";

const blogs = [
  {
    slug: "healthier-lifestyle",
    title: "5 Evidence-Based Strategies for a Healthier Lifestyle",
    image:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1600&auto=format&fit=crop",
    author: "Dr. Sarah Johnson",
    authorTitle: "Board Certified Nutrition Specialist",
    date: "March 15, 2023",
    readTime: "5 min read",
    excerpt: "Discover scientifically-backed approaches to improve your overall wellbeing through sustainable lifestyle modifications.",
    content: `
      Adopting a healthier lifestyle is one of the most impactful decisions you can make for your long-term wellbeing. Research consistently demonstrates that simple, consistent habits can significantly reduce the risk of chronic diseases and enhance quality of life.

      ## 1. Optimize Your Nutritional Intake 🍎
      Focus on incorporating whole, nutrient-dense foods into your diet. Emphasize:
      - Fresh fruits and vegetables (aim for 5-7 servings daily)
      - Lean proteins including fish, poultry, and plant-based alternatives
      - Whole grains and complex carbohydrates
      - Healthy fats from sources like avocados, nuts, and olive oil

      ## 2. Maintain Regular Physical Activity 🏃
      The American Heart Association recommends at least 150 minutes of moderate-intensity exercise weekly. Consider:
      - Brisk walking or jogging
      - Strength training twice weekly
      - Flexibility and balance exercises
      - Incorporating movement throughout your workday

      ## 3. Prioritize Quality Sleep 😴
      Sleep is fundamental to cognitive function, immune health, and metabolic regulation. Strategies include:
      - Maintaining consistent sleep-wake cycles
      - Creating a dark, cool sleeping environment
      - Limiting screen time before bed
      - Establishing a relaxing pre-sleep routine

      ## 4. Implement Stress Management Techniques 🧘
      Chronic stress contributes to numerous health concerns. Effective approaches:
      - Mindfulness meditation practice
      - Deep breathing exercises
      - Regular physical activity
      - Maintaining social connections

      ## 5. Ensure Proper Hydration 💧
      Adequate hydration supports cellular function, cognitive performance, and physical endurance. Recommendations:
      - Consume 2-3 liters of water daily
      - Increase intake during physical activity
      - Monitor hydration through urine color
      - Include water-rich foods in your diet

      *Remember: Sustainable changes implemented gradually yield the most lasting results. Consult with healthcare professionals before making significant lifestyle alterations.*
    `,
  },
  {
    slug: "generic-medicines",
    title: "Understanding Generic Medicines: Safety, Efficacy, and Cost Considerations",
    image:
      "https://images.unsplash.com/photo-1580281657521-4c4f1f88fd3b?q=80&w=1600&auto=format&fit=crop",
    author: "Dr. Michael Chen",
    authorTitle: "Clinical Pharmacologist",
    date: "April 2, 2023",
    readTime: "7 min read",
    excerpt: "A comprehensive analysis of generic medications and their role in modern healthcare delivery.",
    content: `
      Generic medications represent a critical component of accessible, affordable healthcare. Understanding their development, regulation, and appropriate use is essential for both patients and providers.

      ## Regulatory Standards and Approval Process
      Generic drugs undergo rigorous evaluation by regulatory bodies including the FDA. Key requirements:
      - **Bioequivalence**: Must demonstrate equivalent pharmacokinetic profiles
      - **Quality Standards**: Same manufacturing practices as brand-name counterparts
      - **Therapeutic Equivalence**: Identical active ingredients, strength, and dosage form

      ## Clinical Evidence and Safety Profile
      Extensive research supports the safety and efficacy of generic medications:
      - Systematic reviews confirm comparable clinical outcomes
      - Post-market surveillance ensures ongoing safety monitoring
      - Quality control measures maintain consistent standards

      ## Economic Impact and Accessibility
      Generic medications significantly reduce healthcare costs:
      - Average savings of 80-85% compared to brand-name drugs
      - Increased medication adherence through improved affordability
      - Reduced overall healthcare expenditure

      ## Common Misconceptions Addressed
      - **Myth**: Generics are inferior quality
        *Fact**: Same active ingredients, manufacturing standards, and therapeutic effects

      - **Myth**: Different fillers affect efficacy
        *Fact**: Inactive ingredients must meet safety standards and not impact bioavailability

      Consultation with healthcare providers ensures appropriate medication selection based on individual patient needs and clinical considerations.
    `,
  },
  {
    slug: "regular-checkups",
    title: "The Critical Importance of Regular Health Checkups: Preventive Care Strategies",
    image:
      "https://images.unsplash.com/photo-1576765607924-bf91e6d2f9e0?q=80&w=1600&auto=format&fit=crop",
    author: "Dr. Emily Rodriguez",
    authorTitle: "Preventive Medicine Specialist",
    date: "May 10, 2023",
    readTime: "6 min read",
    excerpt: "Exploring how routine health assessments contribute to early detection and improved health outcomes.",
    content: `
      Preventive healthcare through regular checkups represents a cornerstone of modern medical practice. These assessments facilitate early intervention, potentially altering disease trajectories and improving long-term outcomes.

      ## Comprehensive Health Assessment Components
      Modern preventive checkups incorporate multiple screening modalities:

      ### Cardiovascular Risk Evaluation
      - Blood pressure monitoring and management
      - Lipid profile assessment
      - Diabetes screening through HbA1c testing
      - Body composition analysis

      ### Cancer Screening Protocols
      Evidence-based screening recommendations based on age, gender, and risk factors:
      - Mammography and breast health assessment
      - Colonoscopy for colorectal cancer detection
      - PSA testing when clinically indicated
      - Skin cancer surveillance

      ### Metabolic and Organ Function
      - Comprehensive metabolic panel
      - Liver and kidney function tests
      - Thyroid function assessment
      - Nutritional status evaluation

      ## Age-Specific Preventive Recommendations
      ### Young Adults (20-39 years)
      - Baseline health assessment
      - Lifestyle counseling
      - Reproductive health screening
      - Mental health evaluation

      ### Middle Age (40-65 years)
      - Increased cancer screening frequency
      - Cardiovascular risk stratification
      - Bone density assessment
      - Vision and hearing evaluation

      ### Senior Population (65+ years)
      - Comprehensive geriatric assessment
      - Cognitive function screening
      - Fall risk evaluation
      - Polypharmacy review

      ## The Economic Rationale for Preventive Care
      Research demonstrates that preventive services:
      - Reduce emergency department utilization
      - Decrease hospital admission rates
      - Lower overall healthcare costs
      - Improve workforce productivity

      *Regular checkups should be tailored to individual risk factors, family history, and specific health concerns. Consult with your healthcare provider to develop an appropriate preventive care plan.*
    `,
  },
];

function renderContent(content: string) {
  return content.split('\n').map((line, index) => {
    if (line.startsWith('## ')) {
      return <h2 key={index} className="text-2xl font-semibold text-gray-800 mt-8 mb-4">{line.replace('## ', '')}</h2>;
    }
    if (line.startsWith('### ')) {
      return <h3 key={index} className="text-xl font-semibold text-gray-700 mt-6 mb-3">{line.replace('### ', '')}</h3>;
    }
    if (line.startsWith('- ')) {
      return (
        <li key={index} className="flex items-start mb-2">
          <span className="text-green-600 mr-2 mt-1">•</span>
          <span>{line.replace('- ', '')}</span>
        </li>
      );
    }
    if (line.trim() === '') {
      return <br key={index} />;
    }
    return (
      <p key={index} className="text-gray-600 leading-7 mb-4">
        {line}
      </p>
    );
  });
}

export default function BlogDetails({ params }: { params: { slug: string } }) {
  const blog = blogs.find((b) => b.slug === params.slug);

  if (!blog) return notFound();

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        <article className="max-w-4xl mx-auto px-6 py-12">
          {/* Header Section */}
          <div className="text-center mb-8 mt-14">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {blog.title}
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              {blog.excerpt}
            </p>
            
            <div className="flex flex-wrap justify-center items-center gap-6 text-gray-500 mb-8">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span className="font-medium">{blog.author}</span>
                <span className="text-gray-400">|</span>
                <span className="text-sm">{blog.authorTitle}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{blog.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{blog.readTime}</span>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative h-96 mb-12 rounded-xl overflow-hidden shadow-lg">
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Content Section */}
          <div className="bg-white rounded-xl shadow-sm p-8 lg:p-12">
            <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-600 prose-li:text-gray-600">
              {renderContent(blog.content)}
            </div>
            
            {/* Author Bio */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-400 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">
                    {blog.author.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{blog.author}</h4>
                  <p className="text-gray-600 text-sm">{blog.authorTitle}</p>
                </div>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}