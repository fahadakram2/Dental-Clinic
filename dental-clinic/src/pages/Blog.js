import React, { useState } from "react";
import "./Blog.css";

import blog1 from "../assets/blog/img-1.jpg";
import blog2 from "../assets/blog/img-2.jpeg";
import blog3 from "../assets/blog/img-3.png";
import blog4 from "../assets/blog/img-4.jpg";

function Blog() {
  const [selectedBlog, setSelectedBlog] = useState(null);

  const blogs = [
    {
      title: "Top 5 Tips for Healthy Teeth",
      description:
        "Learn the best daily practices to keep your teeth shining and healthy.",
      image: blog1,
      author: "Dr. Sarah Khan",
      date: "March 10, 2024",
      fullContent: `
Maintaining healthy teeth goes beyond just brushing twice a day. Your oral hygiene habits, diet, and lifestyle all contribute to the strength and appearance of your smile. Here are the top five dentist-approved tips to ensure lifelong dental health.  

 1. Brush Twice Daily – The Right Way
Brushing is the foundation of oral hygiene. Use a soft-bristled toothbrush and fluoride toothpaste. Spend at least two minutes brushing, covering all surfaces of your teeth. Replace your toothbrush every 3 months or sooner if the bristles fray.  

 2. Don’t Forget to Floss
Flossing removes plaque and food particles between teeth that brushing alone misses. Daily flossing prevents gum disease and cavities in tight spaces.  

 3. Eat a Tooth-Friendly Diet
Limit sugary foods and drinks—they fuel harmful bacteria that produce acid, causing decay. Instead, include calcium-rich foods like dairy, leafy greens, and crunchy fruits/vegetables that naturally clean teeth and stimulate saliva.  

 4. Stay Hydrated with Water
Water rinses away food particles, prevents dry mouth, and keeps your mouth clean. Fluoridated water also strengthens enamel and reduces cavity risk.  

 5. Visit Your Dentist Regularly
No matter how well you brush and floss, regular dental checkups are crucial. Dentists can detect problems early, provide professional cleaning, and ensure your smile stays bright and healthy.  

Bonus Tips
- Avoid smoking and excessive alcohol.  
- Use mouthwash to fight bacteria and freshen breath.  
- Wear a mouthguard if you play sports.  

Conclusion  
Healthy teeth require daily care and regular professional support. By following these simple but powerful tips, you’ll not only protect your smile but also improve your overall health.  

- Written by Dr. Sarah Khan  
- Published on March 10, 2024  
`,
    },
    {
      title: "Why Regular Checkups Matter",
      description:
        "Routine dental visits help prevent serious oral health issues early on.",
      image: blog2,
      author: "Dr. Ali Raza",
      date: "March 20, 2024",
      fullContent: `
Many people visit the dentist only when they experience pain, sensitivity, or visible damage. However, dental health works differently: problems often start small and silently progress before symptoms appear. That’s why regular dental checkups are essential. They are not just about cleaning your teeth; they are preventive steps to protect your overall health.  

### Early Detection of Problems
Routine visits allow dentists to detect cavities, gum disease, or oral infections before they become serious. A small cavity treated early can prevent root canal therapy later. Gum disease, if spotted early, can be reversed before leading to tooth loss.  

### Professional Cleaning
Even with proper brushing and flossing, plaque and tartar can build up in areas your toothbrush cannot reach. Dental hygienists use professional tools to remove this buildup, keeping your gums healthy and preventing decay.  

### Oral Cancer Screening
Regular checkups also include oral cancer screenings. Early detection is lifesaving, especially since many oral cancers progress without obvious symptoms. Dentists check for lumps, sores, or abnormal tissue during routine visits.  

### Impact on Overall Health
Poor oral health is linked to serious conditions such as diabetes, heart disease, and even complications during pregnancy. Gum disease increases inflammation throughout the body, putting additional stress on overall health. Regular dental visits help reduce these risks.  

### Cost Savings in the Long Run
Skipping checkups may seem like saving money, but untreated dental problems become far more expensive later. Preventive care is always cheaper than emergency treatments like crowns, implants, or surgeries.  

### Building Confidence
A bright, clean smile boosts self-esteem and confidence. Dentists also provide cosmetic guidance, such as whitening, alignment correction, or lifestyle tips to prevent stains and bad breath.  

**Conclusion**  
Regular dental checkups matter because prevention is always better than cure. Visiting your dentist twice a year not only protects your teeth but also safeguards your overall well-being.  

- Written by Dr. Ali Raza  
- Published on March 20, 2024  
`,
    },
    {
      title: "Braces vs Aligners",
      description:
        "Understand the difference and choose the best orthodontic solution.",
      image: blog3,
      author: "Dr. Maria Ahmed",
      date: "April 5, 2024",
      fullContent: `
Orthodontic treatments have advanced significantly over the past two decades, giving patients more options than ever before to achieve straight, beautiful teeth. Traditionally, braces were the only choice, but with the introduction of clear aligners like Invisalign, patients now face an important decision: should they go for braces or aligners? Each method has its pros and cons, and the right choice depends on individual needs, lifestyle, and treatment goals. 

Braces – The Traditional Path
Braces consist of metal or ceramic brackets bonded to teeth and connected with wires. They gradually move teeth into the desired position through controlled pressure.  
Advantages of braces:
1. Effective for complex cases such as severe misalignment, overcrowding, or bite problems.  
2. Fixed to the teeth, so compliance isn’t an issue.  
3. More affordable compared to aligners in many regions.  
4. Constant progress without the need to remember wearing them.  

Drawbacks of braces:
- More noticeable appearance, though ceramic braces are less visible.  
- Potential discomfort from wires and brackets.  
- Food restrictions (no sticky or hard foods).  
- More challenging oral hygiene due to brackets.  

Aligners – The Modern Solution
Aligners are clear, removable trays designed to fit snugly over teeth. They are replaced every 1–2 weeks as teeth gradually shift.  
Advantages of aligners:
1. Virtually invisible, making them popular among adults and teens.  
2. Removable, allowing patients to eat whatever they like.  
3. Easier oral hygiene—brushing and flossing are hassle-free.  
4. Comfortable with no metal wires or brackets.  

Drawbacks of aligners:
- Require discipline—must be worn 20–22 hours daily.  
- Not always suitable for very complex cases.  
- Can be more expensive than braces.  
- May cause slight lisping initially.  

Which is Right for You?
The choice depends on priorities: if visibility and comfort matter most, aligners are ideal. If cost or complexity of treatment is the concern, braces may be better. Many orthodontists even use a combination of both depending on progress.  

The Role of Your Orthodontist
No matter what you choose, regular checkups and adjustments are essential. Your orthodontist will evaluate your teeth, jaw alignment, and lifestyle needs before recommending the best treatment.  

Conclusion  
Both braces and aligners are effective, but the right option depends on your personal needs, age, and commitment. What matters most is not the method but the outcome—a confident, healthy smile.  

- Written by Dr. Maria Ahmed  
- Published on April 5, 2024  
`,
    },
    {
      title: "Foods That Strengthen Teeth",
      description:
        "Discover which foods help protect your gums and enamel naturally.",
      image: blog4,
      author: "Dr. Hamza Siddiqui",
      date: "April 12, 2024",
      fullContent: `
Your diet influences not only your general health but also your dental health. The foods and drinks you consume daily can either support strong teeth and gums or contribute to decay, erosion, and gum disease. Unlike skincare, which you can apply topically, oral health requires nourishment from within. By choosing the right nutrients, you can protect your enamel, strengthen your gums, and reduce the risk of dental problems in the future. 

In this article, we’ll explore the best foods that strengthen your teeth, why they are effective, and how you can incorporate them into your daily meals. 

1. Dairy Products – Calcium Powerhouses  
Milk, yogurt, and cheese are among the best foods for dental health because they are rich in calcium and phosphorus. These minerals are essential for remineralizing tooth enamel, which acts as a protective shield against cavities. Cheese, in particular, increases saliva production, helping to neutralize acids in your mouth that cause tooth decay. For those who are lactose intolerant, fortified almond milk or soy milk can provide similar benefits.

2. Crunchy Fruits and Vegetables – Natural Toothbrushes  
Apples, carrots, celery, and cucumbers act like nature’s toothbrushes. Their crunchy texture stimulates your gums and scrubs plaque off the surface of teeth while boosting saliva production. Saliva is crucial because it washes away food particles and neutralizes harmful acids. Eating a crunchy apple as a snack not only satisfies hunger but also contributes to dental cleaning in a natural way.

3. Leafy Greens – Nutrient Boost  
Spinach, kale, and other leafy greens are packed with calcium, folic acid, and essential vitamins. Calcium supports strong enamel, while folic acid promotes healthy gums by repairing damaged tissue. Adding leafy greens to smoothies, salads, or soups is an easy way to boost oral health without consuming too many calories.

4. Nuts and Seeds – Minerals in a Bite  
Almonds, walnuts, chia seeds, and sesame seeds provide calcium, magnesium, and phosphorus. These minerals are building blocks for strong teeth and jawbones. Chewing nuts also stimulates saliva flow, further protecting teeth from decay. A small handful of almonds or sunflower seeds as a daily snack can go a long way in keeping your teeth strong.

5. Fish and Lean Protein – Vitamin D Support  
Salmon, sardines, tuna, and eggs are excellent sources of vitamin D, which helps your body absorb calcium more effectively. Without vitamin D, even if you consume enough calcium, your body cannot utilize it properly. These foods also contain phosphorus, another mineral vital for enamel strength. Including fish in your meals twice a week can significantly improve both bone and dental health.

6. Green Tea – Antioxidant Defense  
Green tea is rich in antioxidants known as catechins, which reduce inflammation and fight bacteria in the mouth. It also helps control bad breath and decreases the risk of cavities by lowering acid levels. Unlike sugary beverages, green tea supports oral hygiene while hydrating your body. If you prefer a caffeine-free option, try herbal teas without added sugar.

7. Water – The Ultimate Cleanser  
Nothing beats plain water when it comes to oral health. Water rinses away food particles, maintains hydration, and keeps saliva levels stable. Fluoridated water, in particular, helps strengthen enamel and prevent cavities. Replacing sugary sodas and juices with water is one of the simplest yet most effective steps you can take for better dental health.

8. Foods to Limit – What Weakens Teeth  
Just as some foods strengthen teeth, others weaken them. Sugary snacks, soda, sticky candies, and acidic drinks like citrus juices or energy drinks erode enamel and feed harmful bacteria. While it’s unrealistic to eliminate these entirely, moderation and good oral hygiene (brushing after consumption) can minimize their harmful effects.

9. Creating a Tooth-Friendly Diet Plan  
A balanced dental diet doesn’t mean cutting out everything you enjoy—it’s about making mindful choices. Start your day with yogurt and berries, snack on nuts and crunchy vegetables, include leafy greens and fish in your lunch or dinner, and drink plenty of water throughout the day. Small, consistent habits lead to long-term dental health benefits.

Conclusion  
Your teeth are an integral part of your overall well-being, and caring for them requires more than brushing and flossing. By including calcium-rich dairy, crunchy vegetables, leafy greens, nuts, and vitamin D-rich foods in your daily routine, you give your teeth the best chance to remain strong for life. Pair these habits with regular dental checkups, and you’ll not only maintain a healthy smile but also reduce the risk of serious oral and systemic diseases. 

Remember, the foundation of a beautiful smile lies in what you put on your plate.

- Written by Dr. Hamza Siddiqui  
- Published on April 12, 2024  
      `,
    },
  ];

  return (
    <section className="blog">
      <h1>Our Latest Blogs</h1>
      <p className="intro">
        Stay updated with our dental tips, news, and expert advice.
      </p>

      <div className="blog-cards">
        {blogs.map((blog, index) => (
          <div className="blog-card" key={index}>
            <img src={blog.image} alt={blog.title} className="blog-img" />
            <div className="blog-content">
              <h3>{blog.title}</h3>
              <p>{blog.description}</p>
              <button
                className="btn-read"
                onClick={() => setSelectedBlog(blog)}
              >
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for full blog */}
      {selectedBlog && (
        <div className="blog-modal">
          <div className="blog-modal-content">
            <span className="close-btn" onClick={() => setSelectedBlog(null)}>
              &times;
            </span>
            <h2>{selectedBlog.title}</h2>
            <p className="blog-meta">
              By <strong>{selectedBlog.author}</strong> | {selectedBlog.date}
            </p>
            <img
              src={selectedBlog.image}
              alt={selectedBlog.title}
              className="blog-detail-img"
            />
            <p className="blog-full">{selectedBlog.fullContent}</p>
          </div>
        </div>
      )}
    </section>
  );
}

export default Blog;
