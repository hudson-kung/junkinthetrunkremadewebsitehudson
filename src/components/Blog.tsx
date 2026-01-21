import React, { useState } from 'react';

interface BlogPost {
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
}

const Blog: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<BlogPost | null>(null);

  const allPosts: BlogPost[] = [
    {
      title: '5 Tips for Decluttering Your Home Before a Move',
      excerpt: 'Moving is the perfect time to declutter. Learn our top 5 tips for sorting through your belongings efficiently and deciding what to keep, donate, or toss.',
      content: `Moving presents the perfect opportunity to declutter your life and start fresh. Here are our top 5 tips for effective decluttering before your move:

1. **Start Early**: Begin the decluttering process at least 8 weeks before your move date. This gives you ample time to sort through everything without feeling rushed.

2. **Use the Four-Box Method**: Label four boxes as "Keep," "Donate," "Sell," and "Trash." As you go through each item, decide which box it belongs to. Be honest with yourself about what you really need.

3. **Measure Your New Space**: Get the dimensions of your new home before moving. This helps you decide which furniture will fit and what needs to be sold or donated.

4. **Digitize When Possible**: Scan important documents, photos, and other paper items. This reduces physical clutter while preserving memories.

5. **One Room at a Time**: Don't try to tackle your entire home at once. Focus on one room or even one closet per day to avoid overwhelm.

Remember, the less you move, the less you'll pay in moving costs. Plus, you'll start your new life with a cleaner, more organized space!`,
      date: 'January 15, 2024',
      category: 'Moving Tips'
    },
    {
      title: 'What Items Can Professional Junk Removal Services Take?',
      excerpt: 'From furniture to electronics, discover what items our junk removal service can handle and what we cannot accept for safety and environmental reasons.',
      content: `Professional junk removal services can handle a wide variety of items, but there are some restrictions for safety and environmental reasons. Here's what you need to know:

**What We CAN Take:**
- Furniture (sofas, chairs, tables, beds)
- Appliances (refrigerators, washers, dryers, stoves)
- Electronics (TVs, computers, printers)
- Yard waste and debris
- Construction materials
- Mattresses and box springs
- Hot tubs and spas
- Exercise equipment
- General household clutter

**What We CANNOT Take:**
- Hazardous materials (paint, chemicals, solvents)
- Asbestos
- Biological waste
- Explosives or ammunition
- Oil, fuel, or other flammable liquids
- Medical waste
- Radioactive materials

**Special Considerations:**
Some items may require additional handling or fees:
- Refrigerators and AC units (Freon removal)
- Tires
- Batteries
- Light bulbs (especially CFLs)

Always check with your junk removal provider about specific items, as regulations can vary by location. We're committed to responsible disposal and recycling whenever possible!`,
      date: 'January 10, 2024',
      category: 'Services'
    },
    {
      title: 'Eco-Friendly Junk Disposal: How We Do It',
      excerpt: 'Learn about our commitment to environmentally responsible junk removal and recycling practices that minimize landfill impact.',
      content: `At Quick N Quality Junk Removal, we're committed to protecting the environment while helping you clear out your space. Here's how we ensure eco-friendly disposal:

**Recycling Programs:**
- Metal items are sorted and sent to recycling facilities
- Electronics are processed through certified e-waste recyclers
- Paper and cardboard are recycled whenever possible
- Plastics are sorted by type and recycled appropriately

**Donation Networks:**
- Usable furniture is donated to local charities
- Working appliances are given to families in need
- Clothing and household items are distributed to shelters
- Building materials are donated to Habitat for Humanity

**Responsible Disposal:**
- Hazardous materials are handled by certified disposal companies
- We follow all local and federal environmental regulations
- We minimize landfill usage through aggressive recycling efforts
- Proper documentation is maintained for all disposal activities

**Our Environmental Impact:**
- Over 60% of collected items are recycled or donated
- We partner with local environmental organizations
- Regular audits ensure we're meeting our green goals
- Staff training on best environmental practices

By choosing our service, you're not just clearing your space – you're helping protect the environment. We believe in being responsible stewards of both your property and our planet.`,
      date: 'January 5, 2024',
      category: 'Environment'
    },
    {
      title: 'The Cost of Junk Removal: What to Expect in 2024',
      excerpt: 'Understanding junk removal pricing helps you budget better. We break down the factors that affect costs and how to get the best value.',
      content: `Junk removal costs can vary significantly based on several factors. Here's what you need to know about pricing in 2024:

**Factors That Affect Pricing:**
1. **Volume**: Most companies charge based on how much space your items take up in their truck
2. **Weight**: Heavy items like concrete or dirt may incur additional fees
3. **Type of Items**: Hazardous materials or electronics often have special disposal fees
4. **Location**: Distance and accessibility can affect pricing
5. **Labor**: Items that require extra manpower (like pianos) cost more

**Average Price Ranges:**
- Minimum load: $100-$200
- Quarter truck load: $200-$400
- Half truck load: $400-$600
- Full truck load: $600-$800

**Ways to Save Money:**
- Bundle multiple items together
- Prepare items by placing them curbside
- Schedule during off-peak times
- Get multiple quotes
- Ask about discounts for seniors or military

**What's Included:**
- Labor for loading and removal
- Transportation and disposal fees
- Basic cleanup of the area
- Recycling and donation processing

**Red Flags to Watch For:**
- Companies that charge by the hour (should be by volume)
- Extremely low quotes (may have hidden fees)
- No written estimates
- Lack of proper licensing and insurance

Always get a detailed, written estimate before work begins. A reputable company will be transparent about all costs involved.`,
      date: 'December 28, 2023',
      category: 'Pricing'
    },
    {
      title: 'Office Cleanout Guide: Business Junk Removal Tips',
      excerpt: 'Commercial junk removal requires special planning. Our guide helps businesses navigate office cleanouts efficiently and cost-effectively.',
      content: `Office cleanouts require careful planning to minimize business disruption. Here's our comprehensive guide for businesses:

**Planning Phase:**
- Create a detailed inventory of items to be removed
- Identify items that contain sensitive data
- Schedule the cleanout during off-hours or weekends
- Notify employees and building management
- Arrange for temporary storage if needed

**Data Security Considerations:**
- Properly destroy or wipe hard drives
- Shred sensitive documents
- Remove company information from electronics
- Keep records of data destruction for compliance
- Consider hiring a professional data destruction service

**Common Office Items We Remove:**
- Desks, chairs, and workstations
- Filing cabinets and storage units
- Electronics and computer equipment
- Break room appliances
- Carpet and flooring
- Partition walls and cubicles
- Warehouse and storage items

**Minimizing Business Impact:**
- Phase the removal if possible
- Work in sections to maintain some functionality
- Schedule after business hours when possible
- Have a backup plan for essential operations
- Communicate clearly with staff throughout the process

**Environmental Responsibility:**
- Many office items can be recycled or refurbished
- Electronics should be processed through certified e-waste recyclers
- Furniture can often be donated to schools or nonprofits
- Proper disposal helps your business's sustainability goals

**Cost Considerations:**
- Commercial cleanouts often qualify for volume discounts
- Regular service contracts may be more economical
- Some items have scrap value that can offset costs
- Tax deductions may be available for donated items

A professional junk removal service can help you navigate these considerations while ensuring a smooth, efficient office cleanout process.`,
      date: 'December 20, 2023',
      category: 'Business'
    },
    {
      title: 'DIY vs Professional Junk Removal: Which is Better?',
      excerpt: 'Compare the pros and cons of DIY junk removal versus hiring professionals. Find out which option saves you time and money.',
      content: `Deciding between DIY junk removal and hiring professionals depends on several factors. Let's break down the pros and cons:

**DIY Junk Removal:**

*Pros:*
- Potentially lower cost for small amounts
- Complete control over timing
- Can sort items as you go
- Good exercise!

*Cons:*
- Need to rent or borrow a truck
- Multiple trips to disposal facilities
- Physical labor and potential injury
- Disposal fees and permits
- Time-consuming
- May not know proper disposal methods

**Professional Junk Removal:**

*Pros:*
- Fast and efficient
- Proper equipment and manpower
- Knowledge of disposal regulations
- Insurance coverage
- Recycling and donation handling
- No heavy lifting required

*Cons:*
- Higher upfront cost
- Less control over timing
- Need to schedule in advance

**Cost Comparison:**
- DIY: Truck rental ($50-100/day) + disposal fees + gas + your time
- Professional: $100-800 depending on volume

**When to Choose DIY:**
- Small amounts of junk
- You have access to a truck
- Items are light and easy to handle
- You have plenty of time
- You know proper disposal methods

**When to Choose Professional:**
- Large volumes of junk
- Heavy or bulky items
- Tight timeline
- No access to proper equipment
- Items requiring special disposal
- Want to ensure responsible disposal

**The Bottom Line:**
While DIY might seem cheaper initially, when you factor in your time, equipment rental, disposal fees, and potential risks, professional services often provide better value, especially for larger jobs. Plus, you get the peace of mind that comes with proper, responsible disposal.`,
      date: 'December 15, 2023',
      category: 'Comparison'
    },
    {
      title: 'Preparing for Your Junk Removal Appointment',
      excerpt: 'Get the most out of your junk removal service with these preparation tips. Learn how to organize items for faster, more efficient removal.',
      content: `Proper preparation can make your junk removal appointment faster and more cost-effective. Here's how to get ready:

**Before the Appointment:**
1. **Create an Inventory**: List all items you want removed to ensure nothing is missed
2. **Separate Items**: Group similar items together (electronics, furniture, etc.)
3. **Clear Access Paths**: Ensure clear pathways to all items
4. **Identify Hazards**: Point out any sharp objects, heavy items, or potential dangers
5. **Take Photos**: Document items before removal for insurance purposes

**Day of the Appointment:**
- Park vehicles to allow truck access
- Remove pets from the work area
- Have someone available to answer questions
- Keep valuable items separate
- Ensure good lighting in work areas

**What to Keep Separate:**
- Important documents
- Valuables or sentimental items
- Items you want to sell or donate yourself
- Hazardous materials (we'll handle these separately)

**Safety Considerations:**
- Wear closed-toe shoes during the process
- Keep children away from the work area
- Don't try to move extremely heavy items yourself
- Point out any structural concerns

**Communication Tips:**
- Be specific about what stays and what goes
- Ask about recycling and donation options
- Discuss any access challenges (stairs, narrow doors)
- Get a clear estimate before work begins
- Ask about the cleanup process

**After the Removal:**
- Inspect the area to ensure everything is clean
- Get a receipt or invoice
- Ask about recycling/disposal documentation
- Leave a review if you're satisfied

**Cost-Saving Tips:**
- Consolidate small items into boxes
- Disassemble furniture if possible
- Place items curbside when feasible
- Bundle multiple removal tasks together
- Schedule during off-peak times

Proper preparation not only saves time but can also reduce costs. The more organized you are, the more efficient the removal process will be!`,
      date: 'December 10, 2023',
      category: 'Tips'
    },
    {
      title: 'Seasonal Junk Removal: Spring Cleaning Essentials',
      excerpt: 'Spring is the perfect time for deep cleaning and decluttering. Discover our seasonal junk removal tips and services.',
      content: `Spring cleaning is more than just a tradition – it's the perfect opportunity to refresh your living space. Here's our guide to seasonal junk removal:

**Spring Cleaning Checklist:**

**Indoor Spaces:**
- Closets: Sort winter clothes, donate what you didn't wear
- Garage: Clear out accumulated clutter and old items
- Attic/Basement: Remove forgotten items and moisture-damaged goods
- Kitchen: Expired food, old appliances, unused gadgets
- Living areas: Furniture, decor, and entertainment items

**Outdoor Spaces:**
- Yard waste: Branches, leaves, and garden debris
- Old furniture: Weathered patio sets and rusted grills
- Tools and equipment: Broken or duplicate items
- Play equipment: Outgrown toys and structures

**Seasonal Items to Consider Removing:**
- Holiday decorations that didn't make it out this year
- Winter sports equipment that needs replacement
- Heavy winter clothing taking up space
- Salt and snow removal supplies
- Drafty windows or old storm doors

**Spring Cleaning Benefits:**
- Improved indoor air quality
- More living space
- Reduced allergens
- Better organization
- Mental clarity and reduced stress

**Eco-Friendly Spring Cleaning:**
- Donate usable items to spring charity drives
- Recycle electronics through e-waste programs
- Compost organic yard waste
- Use eco-friendly cleaning products
- Properly dispose of hazardous materials

**Timing Tips:**
- Start early before the heat of summer
- Schedule junk removal on a dry day
- Plan for multiple weekends if needed
- Coordinate with community clean-up events

**Cost-Effective Strategies:**
- Bundle indoor and outdoor removal together
- Schedule with neighbors for potential discounts
- Take advantage of spring promotional offers
- Plan ahead to avoid emergency rates

**Safety Considerations:**
- Watch for pests that may have nested in stored items
- Be careful with heavy lifting after winter inactivity
- Check for mold or water damage
- Use proper protective equipment

Spring cleaning sets the tone for the entire year. A thorough decluttering session can transform your home and improve your quality of life. Plus, you'll be ready to enjoy the warmer months in a clean, organized space!`,
      date: 'December 5, 2023',
      category: 'Seasonal'
    },
    {
      title: 'Junk Removal for Real Estate: Staging and Selling',
      excerpt: 'Real estate professionals rely on junk removal services to prepare properties for sale. Learn how we help homes show their best.',
      content: `Junk removal is crucial for real estate transactions. A clean, clutter-free property sells faster and for more money. Here's how professional junk removal helps:

**Pre-Listing Preparation:**
- Remove personal clutter that distracts buyers
- Clear out garages and basements for better showing
- Remove outdated furniture and decor
- Eliminate "problem areas" that might concern buyers
- Create neutral, appealing spaces

**Common Items We Remove for Real Estate:**
- Old furniture and appliances
- Personal belongings left behind
- Yard debris and overgrown vegetation
- Construction materials from renovations
- Garage and shed contents
- Pool equipment and hot tubs
- Storage unit contents

**Impact on Property Value:**
- Cluttered homes can appear 10-20% smaller
- Junk removal can increase perceived value by $5,000-$15,000
- Clean properties sell 30-50% faster
- Better photos lead to more showings
- Reduced buyer negotiation points

**Working with Real Estate Professionals:**
- Coordinate with stagers and photographers
- Work within tight closing timelines
- Handle estate cleanouts sensitively
- Provide documentation for tax purposes
- Offer emergency services for last-minute needs

**Estate and Foreclosure Properties:**
- Complete property cleanouts
- Sensitive handling of personal items
- Secure disposal of confidential documents
- Yard maintenance and debris removal
- Preparation for renovation or demolition

**Timeline Considerations:**
- 2-3 weeks before listing for best results
- Same-day service for urgent situations
- Flexible scheduling around showings
- Post-showing cleanup available

**Cost vs. Return on Investment:**
- Average junk removal cost: $300-$800
- Potential increase in sale price: $5,000-$20,000
- Faster sale means less carrying cost
- Better buyer perception leads to higher offers
- Reduced negotiation leverage for buyers

**Environmental Benefits:**
- Donate usable items to local charities
- Recycle building materials and fixtures
- Proper disposal of hazardous materials
- Sustainable practices appeal to eco-conscious buyers

**Tips for Real Estate Agents:**
- Include junk removal in listing preparation budget
- Before/after photos for marketing
- Highlight "move-in ready" status
- Use cleanout as selling point
- Coordinate with other service providers

Professional junk removal is an investment that pays dividends in the real estate market. A clean, well-presented property not only sells faster but often commands a higher price, making the service well worth the cost.`,
      date: 'November 28, 2023',
      category: 'Real Estate'
    }
  ];

  const displayPosts = showAll ? allPosts : allPosts.slice(0, 3);

  const handleReadMore = (post: BlogPost) => {
    setSelectedArticle(post);
  };

  const handleViewAll = () => {
    setShowAll(!showAll);
  };

  const handleCloseArticle = () => {
    setSelectedArticle(null);
  };

  return (
    <section className="blog">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">BLOG</h2>
          <p className="section-subtitle">Tips, tricks, and insights from our junk removal experts</p>
        </div>
        
        <div className="blog-grid">
          {displayPosts.map((post, index) => (
            <article key={index} className="blog-card">
              <div className="blog-category">{post.category}</div>
              <h3 className="blog-title">{post.title}</h3>
              <p className="blog-excerpt">{post.excerpt}</p>
              <div className="blog-meta">
                <span className="blog-date">{post.date}</span>
                <button 
                  className="blog-read-more" 
                  onClick={() => handleReadMore(post)}
                >
                  Read More →
                </button>
              </div>
            </article>
          ))}
        </div>
        
        <div className="blog-cta">
          <button className="btn btn-secondary" onClick={handleViewAll}>
            {showAll ? 'Show Less Articles' : 'View All Articles'}
          </button>
        </div>
      </div>

      {/* Article Modal */}
      {selectedArticle && (
        <div className="article-modal" onClick={handleCloseArticle}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="article-category">{selectedArticle.category}</span>
              <button className="close-btn" onClick={handleCloseArticle}>×</button>
            </div>
            <h2 className="article-title">{selectedArticle.title}</h2>
            <p className="article-date">{selectedArticle.date}</p>
            <div className="article-content">
              {selectedArticle.content.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div className="modal-footer">
              <button className="btn btn-primary" onClick={() => window.location.href = 'tel:650-732-9369'}>
                Schedule Service
              </button>
              <button className="btn btn-secondary" onClick={handleCloseArticle}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Blog;
