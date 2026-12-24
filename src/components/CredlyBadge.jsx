import { useEffect } from 'react';
import { Box } from '@mui/material';

export default function CredlyBadge({ badgeId }) {
  const id = badgeId || 'd7e5178c-7592-46cb-bd12-98a112a702d6';
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.async = true;
    script.src = 'https://cdn.credly.com/assets/utilities/embed.js';
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <Box
      component="div"
      data-iframe-width="150"
      data-iframe-height="270"
      data-share-badge-id={id}
      data-share-badge-host="https://www.credly.com"
      sx={{ display: 'inline-block', my: 1 }}
    />
  );
}