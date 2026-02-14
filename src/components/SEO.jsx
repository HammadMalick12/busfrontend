import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, type = 'website', image = null }) => {
  const siteUrl = 'https://busbookingpro.com';
  const defaultImage = `${siteUrl}/og-image.jpg`;

  const schemaOrg = {
    '@context': 'https://schema.org',
    '@type': type === 'article' ? 'Article' : 'WebPage',
    name: title,
    description: description,
    url: siteUrl,
    publisher: {
      '@type': 'Organization',
      name: 'BusBooking Pro',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`
      }
    },
    image: image || defaultImage,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': siteUrl
    }
  };

  if (type === 'booking') {
    schemaOrg['@type'] = 'BookingPage';
    schemaOrg.bookingTime = new Date().toISOString();
  }

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title} | BusBooking Pro</title>
      <meta name="description" content={description} />
      <meta name="keywords" content="bus booking, bus tickets, online booking, travel, transportation" />
      
      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={siteUrl} />
      <meta property="og:image" content={image || defaultImage} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image || defaultImage} />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(schemaOrg)}
      </script>
      
      {/* Additional Structured Data for Booking */}
      {type === 'booking' && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Reservation",
            "reservationFor": {
              "@type": "BusTrip",
              "name": "Bus Journey",
              "departureBusStop": {
                "@type": "BusStop",
                "name": "Bus Station"
              },
              "arrivalBusStop": {
                "@type": "BusStop",
                "name": "Destination Station"
              }
            },
            "underName": {
              "@type": "Person",
              "name": "Customer"
            },
            "reservationStatus": "https://schema.org/ReservationConfirmed",
            "reservationId": "BUS-123456",
            "provider": {
              "@type": "Organization",
              "name": "BusBooking Pro"
            }
          })}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;