// Drapeau du Sénégal : Vert | Jaune (avec étoile verte) | Rouge
// Utilisable partout dans le site

export default function SenegalFlag({ className = "h-4 w-6", rounded = "rounded-sm" }) {
  return (
    <span
      className={`inline-flex overflow-hidden border border-white/20 flex-shrink-0 ${rounded} ${className}`}
      title="République du Sénégal"
      role="img"
      aria-label="Drapeau du Sénégal"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 30 20"
        className="w-full h-full"
      >
        {/* Bande verte (gauche) */}
        <rect x="0" y="0" width="10" height="20" fill="#00853F" />
        {/* Bande jaune (centre) */}
        <rect x="10" y="0" width="10" height="20" fill="#FDEF42" />
        {/* Étoile verte à 5 branches au centre du jaune */}
        <polygon
          points="15,6.5 16.1,9.9 19.7,9.9 16.8,12 17.9,15.4 15,13.3 12.1,15.4 13.2,12 10.3,9.9 13.9,9.9"
          fill="#00853F"
        />
        {/* Bande rouge (droite) */}
        <rect x="20" y="0" width="10" height="20" fill="#E31B23" />
      </svg>
    </span>
  );
}
