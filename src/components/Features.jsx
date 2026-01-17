const Features = () => {
  return (
    <section id='features' className='features'>
      <h2>Key Features</h2>
      <div className='feature-grid'>
        <div className='card'>
          <h3>🚀 Production-Ready Setup</h3>
          <p>
            Built using React + Vite with optimized development and clean build
            configuration.
          </p>
        </div>

        <div className='card'>
          <h3>🧩 Modular Architecture</h3>
          <p>
            Well-structured, reusable components following real-world project
            practices.
          </p>
        </div>

        <div className='card'>
          <h3>🌐 Local Network Access</h3>
          <p>
            Application served via local IP address for cross-device testing.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;
