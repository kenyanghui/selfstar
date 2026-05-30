import AssessmentForm from '@/components/AssessmentForm';

export default function AssessmentPage() {
  return (
    <div className="pt-24 pb-20">
      <section className="relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-galaxy-white mb-4">
              你的学习<span className="text-gradient">段位</span>是？
            </h1>
            <p className="text-galaxy-offwhite/60 max-w-xl mx-auto">
              做一套简短的测评，系统会自动找出你在学习上的短板——比你自己还了解你。
            </p>
          </div>

          <AssessmentForm />
        </div>
      </section>
    </div>
  );
}
