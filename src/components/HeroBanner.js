function HeroBanner() {
  return (
    <div
      style={{
        width: "100%",
        height: "350px",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1600')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "rgba(255,255,255,0.8)",
          padding: "20px 30px",
          borderRadius: "10px",
        }}
      >
        <h1>Welcome to Amazon</h1>
        <p>Shop Electronics, Fashion, Books and more.</p>
      </div>
    </div>
  );
}

export default HeroBanner;