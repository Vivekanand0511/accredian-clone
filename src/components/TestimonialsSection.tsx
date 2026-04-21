export default function TestimonialsSection() {
  const testimonials = [
    {
      quote: "Accredian Enterprise completely transformed how we handle employee onboarding and continuous learning. Highly recommended.",
      author: "Sarah Jenkins",
      role: "CHRO, TechFlow Inc.",
      initials: "SJ"
    },
    {
      quote: "The advanced analytics dashboard gave us visibility into skill gaps we didn't even know existed within our organization.",
      author: "Michael Chang",
      role: "VP of Engineering, DataSys",
      initials: "MC"
    }
  ];

  return (
    <section id="testimonials" className="w-full py-20 px-8 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Trusted by Industry Leaders</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="p-8 bg-white border border-gray-100 rounded-2xl shadow-sm">
              <p className="text-lg text-slate-600 italic mb-8">"{testimonial.quote}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  {testimonial.initials}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{testimonial.author}</h4>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}