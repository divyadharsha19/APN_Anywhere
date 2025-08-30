import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle,
  Send,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import toast from 'react-hot-toast';

const Contact = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    type: 'general'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState('contact');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast.success('Message sent successfully! We\'ll get back to you within 24 hours.');
      setContactForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        type: 'general'
      });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value
    });
  };

  const faqData = [
    {
      category: 'Orders & Delivery',
      questions: [
        {
          question: 'How long does delivery take?',
          answer: 'We typically deliver within 3-5 business days. For orders above ₹500, we offer free delivery. You can track your order status in the "My Orders" section.'
        },
        {
          question: 'What are the delivery charges?',
          answer: 'Delivery is free for orders above ₹500. For orders below ₹500, we charge ₹50 as delivery fee.'
        },
        {
          question: 'Can I cancel my order?',
          answer: 'Yes, you can cancel your order if it\'s still in "Pending" or "Confirmed" status. Once the order is packed, cancellation is not possible.'
        },
        {
          question: 'Do you deliver on weekends?',
          answer: 'Yes, we deliver on weekends. However, delivery times may be slightly longer during weekends and holidays.'
        }
      ]
    },
    {
      category: 'Products & Quality',
      questions: [
        {
          question: 'How do you ensure product quality?',
          answer: 'We source our products directly from trusted farmers and suppliers. All products undergo quality checks before packaging and delivery.'
        },
        {
          question: 'Are your products organic?',
          answer: 'We offer both organic and conventional products. Organic products are clearly marked with an "Organic" label on the product page.'
        },
        {
          question: 'What if I receive damaged products?',
          answer: 'If you receive damaged or defective products, please contact us within 24 hours of delivery. We\'ll arrange for a replacement or refund.'
        },
        {
          question: 'Do you have bulk purchase discounts?',
          answer: 'Yes, we offer special discounts for bulk purchases. Contact us directly for bulk order pricing and availability.'
        }
      ]
    },
    {
      category: 'Payment & Pricing',
      questions: [
        {
          question: 'What payment methods do you accept?',
          answer: 'Currently, we accept Cash on Delivery (COD). Online payment options including UPI, cards, and net banking will be available soon.'
        },
        {
          question: 'How often do prices change?',
          answer: 'Our prices are updated based on market rates. You can check current market rates in the "Market Rates" section. We also send price alerts if you\'ve subscribed to them.'
        },
        {
          question: 'Do you offer any loyalty programs?',
          answer: 'We\'re working on a loyalty program for our regular customers. Stay tuned for updates!'
        }
      ]
    },
    {
      category: 'Account & Technical',
      questions: [
        {
          question: 'How do I create an account?',
          answer: 'Click on "Register" in the top menu, fill in your details, and verify your email address. You can then start shopping immediately.'
        },
        {
          question: 'I forgot my password. What should I do?',
          answer: 'Click on "Forgot Password" on the login page and enter your email address. We\'ll send you instructions to reset your password.'
        },
        {
          question: 'How do I set up price alerts?',
          answer: 'Go to the "Notifications" section in your account and click "Add Price Alert". Select the product and alert preferences.'
        },
        {
          question: 'Is my personal information secure?',
          answer: 'Yes, we take data security seriously. All personal information is encrypted and stored securely. We never share your data with third parties.'
        }
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Get in Touch</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          We're here to help! Whether you have questions about our products, need support with your order, 
          or want to learn more about our family business, we'd love to hear from you.
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex justify-center space-x-8">
          <button
            onClick={() => setActiveTab('contact')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'contact'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Contact Us
          </button>
          <button
            onClick={() => setActiveTab('faq')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'faq'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            FAQ
          </button>
        </nav>
      </div>

      {/* Contact Tab */}
      {activeTab === 'contact' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                  <p className="text-gray-600">+91 98765 43210</p>
                  <p className="text-gray-600">+91 87654 32109</p>
                  <p className="text-sm text-gray-500 mt-1">Mon-Sat: 9:00 AM - 7:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                  <p className="text-gray-600">info@apnanywhere.com</p>
                  <p className="text-gray-600">support@apnanywhere.com</p>
                  <p className="text-sm text-gray-500 mt-1">We respond within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Address</h3>
                  <p className="text-gray-600">
                    123 Spice Market Street<br />
                    Dhal Bazaar, Mumbai - 400001<br />
                    Maharashtra, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Business Hours</h3>
                  <div className="text-gray-600 space-y-1">
                    <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
                    <p>Saturday: 9:00 AM - 6:00 PM</p>
                    <p>Sunday: 10:00 AM - 4:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* About Our Family Business */}
            <div className="mt-8 p-6 bg-primary-50 rounded-lg">
              <h3 className="font-semibold text-primary-900 mb-3">About Our Family Business</h3>
              <p className="text-primary-800 text-sm leading-relaxed">
                Apn Anywhere has been serving quality dhal and spices for over 25 years. 
                Started by our grandfather in a small shop in Mumbai, we've grown to serve 
                customers across the region while maintaining our commitment to quality and 
                traditional values. Every product is carefully selected and tested by our family 
                to ensure you get the best.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="card p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={contactForm.name}
                      onChange={handleChange}
                      className="input-field"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={contactForm.phone}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={contactForm.email}
                    onChange={handleChange}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Inquiry Type
                  </label>
                  <select
                    name="type"
                    value={contactForm.type}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="order">Order Support</option>
                    <option value="product">Product Question</option>
                    <option value="bulk">Bulk Order</option>
                    <option value="complaint">Complaint</option>
                    <option value="suggestion">Suggestion</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={contactForm.subject}
                    onChange={handleChange}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={contactForm.message}
                    onChange={handleChange}
                    rows="5"
                    className="input-field"
                    placeholder="Please describe your inquiry in detail..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-blue-900">Quick Response Guarantee</p>
                    <p className="text-sm text-blue-700 mt-1">
                      We typically respond to all inquiries within 24 hours. For urgent matters, 
                      please call us directly.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FAQ Tab */}
      {activeTab === 'faq' && (
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <HelpCircle className="h-16 w-16 text-primary-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Frequently Asked Questions</h2>
            <p className="text-gray-600">
              Find answers to common questions about our products, orders, and services.
            </p>
          </div>

          <div className="space-y-8">
            {faqData.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h3 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                  {category.category}
                </h3>
                
                <div className="space-y-4">
                  {category.questions.map((faq, faqIndex) => (
                    <div key={faqIndex} className="card p-6">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-start gap-2">
                        <MessageCircle className="h-5 w-5 text-primary-600 mt-0.5 flex-shrink-0" />
                        {faq.question}
                      </h4>
                      <p className="text-gray-700 leading-relaxed ml-7">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Still Have Questions */}
          <div className="mt-12 text-center">
            <div className="card p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Still have questions?</h3>
              <p className="text-gray-600 mb-6">
                Can't find the answer you're looking for? Our customer support team is here to help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setActiveTab('contact')}
                  className="btn-primary"
                >
                  Contact Support
                </button>
                <a
                  href="tel:+919876543210"
                  className="btn-outline flex items-center justify-center gap-2"
                >
                  <Phone className="h-4 w-4" />
                  Call Us Now
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;

