import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { STORAGE_KEYS, writeStorage } from '../utils/storage';

function renderAtRoute(initialRoute = '/vault') {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <App />
    </MemoryRouter>
  );
}

describe('Navbar, Mobile Drawer, Notifications, and Authenticated Dashboard Routing', () => {
  it('opens Vault Notifications popover on Bell click WITHOUT minting a fake order', () => {
    renderAtRoute('/vault');

    const bellButton = screen.getByRole('button', { name: /vault notifications/i });
    fireEvent.click(bellButton);

    expect(screen.getByRole('dialog', { name: /vault notifications panel/i })).toBeInTheDocument();
    expect(screen.getByText(/no active allocations yet/i)).toBeInTheDocument();
    expect(screen.queryByRole('dialog', { name: /allocation pass minted/i })).not.toBeInTheDocument();
  });

  it('toggles mobile navigation drawer and auto-closes upon selecting a route', () => {
    renderAtRoute('/vault');

    const menuToggle = screen.getByRole('button', { name: /toggle navigation menu/i });
    fireEvent.click(menuToggle);

    const drawer = screen.getByRole('dialog', { name: /mobile navigation drawer/i });
    expect(drawer).toBeInTheDocument();

    fireEvent.click(within(drawer).getByRole('button', { name: /silhouettes/i }));

    expect(screen.queryByRole('dialog', { name: /mobile navigation drawer/i })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /architectural silhouettes/i })).toBeInTheDocument();
  });

  it('keeps authenticated users logged in and routes to /dashboard when clicking Collector Dashboard', () => {
    writeStorage(STORAGE_KEYS.AUTH, {
      isAuthenticated: true,
      userProfile: {
        name: 'Elena Conti',
        email: 'elena@sepatuku-vault.io',
        euSize: 40,
        footWidth: 'Standard D'
      }
    });

    renderAtRoute('/vault');

    const dashboardBtn = screen.getByRole('button', { name: 'Collector Dashboard' });
    fireEvent.click(dashboardBtn);

    expect(screen.getByRole('heading', { name: 'Elena Conti' })).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEYS.AUTH) || '{}').isAuthenticated).toBe(
      true
    );
  });
});

describe('Storefront Filtering, Empty States & Unified Cart -> Checkout Flow', () => {
  it('renders empty state on /silhouettes for Derby Tech and resets cleanly', () => {
    renderAtRoute('/silhouettes');

    fireEvent.click(screen.getByRole('tab', { name: 'Derby Tech' }));
    expect(screen.getByText(/no active vault pairs in “derby tech”/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /show all silhouettes/i }));
    expect(screen.getByRole('heading', { name: 'The Runner 01' })).toBeInTheDocument();
  });

  it('clears transient search query after selecting a search result so /silhouettes stays populated', () => {
    renderAtRoute('/vault');

    fireEvent.click(screen.getByRole('button', { name: /^search$/i }));
    const searchInput = screen.getByRole('textbox', { name: /search silhouettes and materials/i });
    fireEvent.change(searchInput, { target: { value: 'Loafer' } });

    const searchDialog = screen.getByRole('dialog', { name: /global catalog search/i });
    fireEvent.click(within(searchDialog).getByRole('button', { name: /parisian bit loafer/i }));

    // Now navigate to /silhouettes and confirm all 3 active silhouette series display
    fireEvent.click(screen.getByRole('button', { name: /^silhouettes$/i }));
    expect(screen.getByRole('heading', { name: 'The Runner 01' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'The Court Low' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'The Sienna Mule' })).toBeInTheDocument();
  });

  it('renders empty state on /archive when Prototypes filter is selected', () => {
    renderAtRoute('/archive');

    fireEvent.click(screen.getByRole('button', { name: 'Prototypes' }));
    expect(screen.getByText(/no archival records match your filter/i)).toBeInTheDocument();
  });

  it('completes PDP -> Reserve Cart -> Guest Checkout with exact selected colorway and no /auth redirect', () => {
    renderAtRoute('/purchase');

    // Select Alabaster Cream colorway & EU 43
    fireEvent.click(screen.getByRole('button', { name: /alabaster cream/i }));
    fireEvent.click(screen.getByRole('button', { name: '43' }));

    // Add to Atelier Reserve drawer
    fireEvent.click(screen.getByRole('button', { name: /add to reserve — eu 43/i }));

    const drawer = screen.getByRole('dialog', { name: /your atelier reserve/i });
    expect(within(drawer).getByText(/alabaster cream/i)).toBeInTheDocument();

    // Mint Allocation Pass as guest without clashing with /auth
    fireEvent.click(within(drawer).getByRole('button', { name: /mint allocation pass/i }));

    const successModal = screen.getByRole('dialog', { name: /allocation pass minted/i });
    expect(within(successModal).getByText('Alabaster Cream')).toBeInTheDocument();
    expect(within(successModal).getByText('EU 43')).toBeInTheDocument();

    // Navigate to /confirmation receipt cleanly without redirecting to /auth
    fireEvent.click(within(successModal).getByRole('button', { name: /view cryptographic receipt/i }));
    expect(screen.getByText(/official receipt/i)).toBeInTheDocument();
    expect(screen.queryByText(/authentication portal/i)).not.toBeInTheDocument();
  });
});
