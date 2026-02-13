
const About = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center bg-gradient-to-r from-indigo-300 via-white to-purple-300">
      <div className="bg-white p-8 my-8 rounded-xl shadow-lg max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-bold text-purple-800 mb-6">
          About This Platform
        </h1>

        <p className="text-slate-600 text-lg md:text-xl leading-relaxed max-w-2xl">
          This anonymous story sharing platform allows users to share their feelings,
          experiences, and untold stories without revealing their identity.
          <br /><br />
          The goal of this project is to create a safe digital space where emotions
          matter more than names.
          <br /><br />
          This platform provides a safe, anonymous space for sharing stories about mental health, student life, relationships, and personal struggles. No identities are revealed—express yourself freely.
        </p>
      </div>

    </div>
  );
};

export default About;

