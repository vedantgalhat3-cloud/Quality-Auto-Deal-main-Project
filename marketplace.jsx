/* React app: marketplace — browse + search + sell form + payment (mounts into #marketplace-root)
 * JSX file. Needs api.js loaded first.
 * Loaded with <script type="text/babel" src="..."> — needs a local web server (see README).
 * Wrapped in an IIFE so this file's const/function names never clash with other files. */
(() => {
  const { useState, useEffect, useMemo, useRef } = React;

  const LISTING_FEE = 499; // flat listing fee in INR — wire this up to a real amount from your backend

  const SAMPLE_LISTINGS = [
    { id: 'l1', title: 'Royal Enfield Classic 350', brand: 'Royal Enfield', model: 'Classic 350', year: 2021, price: 128000, mileage: '18,400 km', location: 'Nagpur, MH', description: 'Single owner, recently serviced, new tyres front and rear. Minor scratch on the tank, otherwise excellent condition.', photos: ['https://picsum.photos/seed/qad-re350-1/700/500', 'https://picsum.photos/seed/qad-re350-2/700/500', 'https://picsum.photos/seed/qad-re350-3/700/500'] },
    { id: 'l2', title: 'Honda Activa 6G', brand: 'Honda', model: 'Activa 6G', year: 2022, price: 68000, mileage: '9,200 km', location: 'Pune, MH', description: 'Daily commuter, well maintained with full service history. AC not required — it runs cool.', photos: ['https://picsum.photos/seed/qad-activa-1/700/500', 'https://picsum.photos/seed/qad-activa-2/700/500'] },
    { id: 'l3', title: 'Bajaj Pulsar NS200', brand: 'Bajaj', model: 'Pulsar NS200', year: 2020, price: 98500, mileage: '22,100 km', location: 'Nagpur, MH', description: 'Sporty and fun. Aftermarket exhaust included. Chain and sprocket replaced last month.', photos: ['https://picsum.photos/seed/qad-ns200-1/700/500', 'https://picsum.photos/seed/qad-ns200-2/700/500'] },
    { id: 'l4', title: 'TVS Jupiter', brand: 'TVS', model: 'Jupiter', year: 2019, price: 52000, mileage: '31,000 km', location: 'Nashik, MH', description: 'Reliable scooter, ideal for city rides. Slight wear on the seat cover.', photos: ['https://picsum.photos/seed/qad-jupiter-1/700/500', 'https://picsum.photos/seed/qad-jupiter-2/700/500'] },
    { id: 'l5', title: 'KTM Duke 200', brand: 'KTM', model: 'Duke 200', year: 2021, price: 142000, mileage: '14,600 km', location: 'Nagpur, MH', description: 'Second owner. Stock exhaust, no modifications. Comes with spare set of levers.', photos: ['https://picsum.photos/seed/qad-duke-1/700/500', 'https://picsum.photos/seed/qad-duke-2/700/500'] },
    { id: 'l6', title: 'Yamaha FZ-S', brand: 'Yamaha', model: 'FZ-S V3', year: 2020, price: 87000, mileage: '19,900 km', location: 'Amravati, MH', description: 'Great condition, garage kept. New battery fitted three months ago.', photos: ['https://picsum.photos/seed/qad-fzs-1/700/500', 'https://picsum.photos/seed/qad-fzs-2/700/500'] },
  ];

  function formatINR(n) {
    return '₹' + Number(n).toLocaleString('en-IN');
  }

  function ListingCard({ listing, onOpen }) {
    return (
      <div
        className="listing-card"
        tabIndex="0"
        role="button"
        onClick={() => onOpen(listing)}
        onKeyDown={(e) => { if (e.key === 'Enter') onOpen(listing); }}
      >
        <div className="listing-photo">
          <img src={listing.photos[0]} alt={listing.title} loading="lazy" />
          {listing.isNew && <span className="listing-badge">Just listed</span>}
        </div>
        <div className="listing-body">
          <div className="listing-title">{listing.title}</div>
          <div className="listing-meta">{listing.year} · {listing.mileage} · {listing.location}</div>
          <div className="listing-price">{formatINR(listing.price)}</div>
        </div>
      </div>
    );
  }

  function ListingModal({ listing, onClose }) {
    const [photoIdx, setPhotoIdx] = useState(0);
    const photos = listing.photos;

    function prev() { setPhotoIdx((i) => (i - 1 + photos.length) % photos.length); }
    function next() { setPhotoIdx((i) => (i + 1) % photos.length); }

    return (
      <div className="qad-modal-overlay" onClick={onClose}>
        <div className="qad-modal modal-lg" onClick={(e) => e.stopPropagation()}>
          <div className="qad-modal-head">
            <h3>{listing.title}</h3>
            <button className="qad-modal-close" aria-label="Close" onClick={onClose}>&times;</button>
          </div>
          <div className="qad-modal-body">
            <div className="gallery-main">
              <img src={photos[photoIdx]} alt={`${listing.title} photo ${photoIdx + 1}`} />
              {photos.length > 1 && (
                <React.Fragment>
                  <button className="gallery-nav prev" onClick={prev} aria-label="Previous photo">‹</button>
                  <button className="gallery-nav next" onClick={next} aria-label="Next photo">›</button>
                </React.Fragment>
              )}
            </div>
            {photos.length > 1 && (
              <div className="gallery-thumbs">
                {photos.map((p, i) => (
                  <img key={i} src={p} alt="" className={i === photoIdx ? 'is-active' : ''} onClick={() => setPhotoIdx(i)} />
                ))}
              </div>
            )}

            <div className="detail-grid">
              <div>
                <div className="detail-title">{listing.title}</div>
                <div className="detail-price">{formatINR(listing.price)}</div>
                <p className="detail-desc">{listing.description}</p>
              </div>
              <div>
                <ul className="spec-list">
                  <li><span>Brand</span><span>{listing.brand}</span></li>
                  <li><span>Model</span><span>{listing.model}</span></li>
                  <li><span>Year</span><span>{listing.year}</span></li>
                  <li><span>Mileage</span><span>{listing.mileage}</span></li>
                  <li><span>Location</span><span>{listing.location}</span></li>
                </ul>
                <button
                  className="submit contact-seller"
                  onClick={() => alert('This is a demo — wire this button up to your enquiry/chat backend.')}
                >
                  Contact seller
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  function ListingGrid({ listings, search, onOpen, loading, apiError }) {
    const filtered = useMemo(() => {
      const q = search.trim().toLowerCase();
      if (!q) return listings;
      return listings.filter((l) =>
        [l.title, l.brand, l.model, l.location, l.description].join(' ').toLowerCase().includes(q)
      );
    }, [listings, search]);

    return (
      <div>
        <div className="market-head">
          <h2>{search ? `Results for "${search}"` : 'Bikes for sale'}</h2>
          <span className="market-count">{loading ? 'Loading…' : `${filtered.length} listing${filtered.length === 1 ? '' : 's'}`}</span>
        </div>
        {apiError && <div className="fee-note" style={{ marginBottom: '1rem' }}>Couldn't reach the listings API ({apiError}) — showing sample data instead.</div>}
        {loading ? (
          <div className="market-empty">Fetching listings…</div>
        ) : filtered.length === 0 ? (
          <div className="market-empty">No bikes match that search. Try a different brand, model, or city.</div>
        ) : (
          <div className="listing-grid">
            {filtered.map((l) => <ListingCard key={l.id} listing={l} onOpen={onOpen} />)}
          </div>
        )}
      </div>
    );
  }

  function PhotoDropzone({ photos, onAdd, onRemove }) {
    function handleFiles(fileList) {
      Array.from(fileList).slice(0, 6 - photos.length).forEach((file) => {
        if (!file.type.startsWith('image/')) return;
        const reader = new FileReader();
        reader.onload = (e) => onAdd(e.target.result);
        reader.readAsDataURL(file);
      });
    }
    return (
      <div>
        <div className="photo-drop">
          Click to add photos (up to 6) — clear daylight shots sell faster.
          <input type="file" accept="image/*" multiple onChange={(e) => handleFiles(e.target.files)} />
        </div>
        {photos.length > 0 && (
          <div className="photo-previews">
            {photos.map((src, i) => (
              <div className="thumb" key={i}>
                <img src={src} alt={`Upload ${i + 1}`} />
                <button className="remove" onClick={() => onRemove(i)} aria-label="Remove photo">&times;</button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  function SellForm({ onContinueToPayment }) {
    const [form, setForm] = useState({ title: '', brand: '', model: '', year: '', price: '', mileage: '', location: '', description: '' });
    const [photos, setPhotos] = useState([]);
    const [error, setError] = useState('');

    function update(field, value) { setForm((f) => ({ ...f, [field]: value })); }

    function handleSubmit(e) {
      e.preventDefault();
      if (!form.title || !form.brand || !form.model || !form.year || !form.price || !form.location) {
        setError('Fill in title, brand, model, year, price, and location before continuing.');
        return;
      }
      setError('');
      onContinueToPayment({
        ...form,
        year: Number(form.year),
        price: Number(form.price),
        mileage: form.mileage ? `${form.mileage} km` : 'Not specified',
        photos: photos.length ? photos : ['https://picsum.photos/seed/qad-new-listing/700/500'],
      });
    }

    return (
      <form className="post-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label>Listing title</label>
          <input value={form.title} onChange={(e) => update('title', e.target.value)} placeholder="e.g. Royal Enfield Classic 350" />
        </div>
        <div className="field-row">
          <div className="field">
            <label>Brand</label>
            <input value={form.brand} onChange={(e) => update('brand', e.target.value)} placeholder="e.g. Royal Enfield" />
          </div>
          <div className="field">
            <label>Model</label>
            <input value={form.model} onChange={(e) => update('model', e.target.value)} placeholder="e.g. Classic 350" />
          </div>
        </div>
        <div className="field-row">
          <div className="field">
            <label>Year</label>
            <input type="number" min="1990" max="2026" value={form.year} onChange={(e) => update('year', e.target.value)} placeholder="2021" />
          </div>
          <div className="field">
            <label>Price (₹)</label>
            <input type="number" min="0" value={form.price} onChange={(e) => update('price', e.target.value)} placeholder="120000" />
          </div>
        </div>
        <div className="field-row">
          <div className="field">
            <label>Mileage (km)</label>
            <input type="number" min="0" value={form.mileage} onChange={(e) => update('mileage', e.target.value)} placeholder="18400" />
          </div>
          <div className="field">
            <label>Location</label>
            <input value={form.location} onChange={(e) => update('location', e.target.value)} placeholder="City, state" />
          </div>
        </div>
        <div className="field">
          <label>Description</label>
          <textarea value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Condition, service history, modifications..."></textarea>
        </div>
        <div className="field">
          <label>Photos</label>
          <PhotoDropzone
            photos={photos}
            onAdd={(src) => setPhotos((p) => [...p, src])}
            onRemove={(i) => setPhotos((p) => p.filter((_, idx) => idx !== i))}
          />
        </div>
        {error && <div className="field-error is-visible">{error}</div>}
        <button type="submit" className="submit">Continue to payment</button>
      </form>
    );
  }

  function FeeCard() {
    return (
      <div className="fee-card">
        <h3>Listing fee</h3>
        <div className="fee-row"><span>Standard bike listing</span><span>{formatINR(LISTING_FEE)}</span></div>
        <div className="fee-row"><span>Runs for</span><span>60 days</span></div>
        <div className="fee-row total"><span>Total due</span><span>{formatINR(LISTING_FEE)}</span></div>
        <p className="fee-note">Your listing goes live as soon as payment is confirmed. You can edit the price or mark it sold anytime from your account.</p>
      </div>
    );
  }

  function PaymentModal({ draft, onClose, onPaid }) {
    const [card, setCard] = useState({ name: '', number: '', expiry: '', cvv: '' });
    const [status, setStatus] = useState('form'); // form | processing | done
    const [error, setError] = useState('');

    function formatCardNumber(v) {
      const digits = v.replace(/\D/g, '').slice(0, 16);
      return digits.replace(/(.{4})/g, '$1 ').trim();
    }
    function formatExpiry(v) {
      const digits = v.replace(/\D/g, '').slice(0, 4);
      return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    }

    async function handlePay(e) {
      e.preventDefault();
      const digitCount = card.number.replace(/\D/g, '').length;
      if (!card.name || digitCount !== 16 || !/^\d{2}\/\d{2}$/.test(card.expiry) || card.cvv.length < 3) {
        setError('Check your card details — name, 16-digit card number, MM/YY expiry, and CVV are all required.');
        return;
      }
      setError('');
      setStatus('processing');

      try {
        // Real backend: POST {QAD_API_BASE}/payments/charge. Only the last 4
        // digits go over the wire — never send the full card number or CVV
        // from the client. A production integration should tokenize the card
        // with your gateway's own SDK (Stripe.js, Razorpay Checkout, etc.)
        // and send that token here instead of any raw card fields.
        await window.qadApiRequest('/payments/charge', {
          method: 'POST',
          body: JSON.stringify({ amount: LISTING_FEE, currency: 'INR', cardLast4: card.number.slice(-4) }),
        });

        // Real backend: POST {QAD_API_BASE}/listings with the draft body.
        // Expected response: the created listing, including its server-assigned id.
        const created = await window.qadApiRequest('/listings', {
          method: 'POST',
          body: JSON.stringify(draft),
        }).catch(() => null);

        setStatus('done');
        setTimeout(() => onPaid(created || { ...draft, id: 'l' + Date.now(), isNew: true }), 900);
      } catch (err) {
        // No backend wired up at /payments/charge yet — fall back to the demo
        // flow so the page still works. Remove this catch once billing is live.
        console.warn('Payment API unavailable, using demo flow:', err.message);
        setStatus('done');
        setTimeout(() => onPaid({ ...draft, id: 'l' + Date.now(), isNew: true }), 900);
      }
    }

    return (
      <div className="qad-modal-overlay" onClick={status === 'form' ? onClose : undefined}>
        <div className="qad-modal modal-md" onClick={(e) => e.stopPropagation()}>
          <div className="qad-modal-head">
            <h3>Publish "{draft.title}"</h3>
            {status === 'form' && <button className="qad-modal-close" aria-label="Close" onClick={onClose}>&times;</button>}
          </div>
          <div className="qad-modal-body">
            {status === 'done' ? (
              <div className="pay-success">
                <div className="tick">✓</div>
                <h3>Payment received</h3>
                <p>Your listing is now live in the marketplace.</p>
              </div>
            ) : (
              <React.Fragment>
                <div className="pay-summary">
                  <span>Listing fee</span>
                  <span className="amount">{formatINR(LISTING_FEE)}</span>
                </div>

                <div className="card-preview">
                  <div className="row"><span>CARD NUMBER</span><span>DEMO</span></div>
                  <div className="num">{card.number || '•••• •••• •••• ••••'}</div>
                  <div className="row">
                    <span>{card.name || 'CARDHOLDER NAME'}</span>
                    <span>{card.expiry || 'MM/YY'}</span>
                  </div>
                </div>

                <form onSubmit={handlePay} noValidate>
                  <div className="field">
                    <label>Name on card</label>
                    <input value={card.name} onChange={(e) => setCard((c) => ({ ...c, name: e.target.value }))} placeholder="As printed on card" disabled={status === 'processing'} />
                  </div>
                  <div className="field">
                    <label>Card number</label>
                    <input inputMode="numeric" value={card.number} onChange={(e) => setCard((c) => ({ ...c, number: formatCardNumber(e.target.value) }))} placeholder="1234 5678 9012 3456" disabled={status === 'processing'} />
                  </div>
                  <div className="field-row">
                    <div className="field">
                      <label>Expiry</label>
                      <input inputMode="numeric" value={card.expiry} onChange={(e) => setCard((c) => ({ ...c, expiry: formatExpiry(e.target.value) }))} placeholder="MM/YY" disabled={status === 'processing'} />
                    </div>
                    <div className="field">
                      <label>CVV</label>
                      <input inputMode="numeric" type="password" maxLength="4" value={card.cvv} onChange={(e) => setCard((c) => ({ ...c, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) }))} placeholder="***" disabled={status === 'processing'} />
                    </div>
                  </div>
                  {error && <div className="field-error is-visible">{error}</div>}
                  <button type="submit" className="submit" disabled={status === 'processing'}>
                    {status === 'processing' ? 'Processing…' : `Pay ${formatINR(LISTING_FEE)} & publish`}
                  </button>
                </form>

                <div className="pay-disclaimer">
                  Demo payment form for prototyping — only the last 4 digits of the card are sent, to your own {'{QAD_API_BASE}'}/payments/charge endpoint, and nothing is charged. Connect a real gateway (Stripe, Razorpay, etc.) and tokenize the card client-side before accepting real payments.
                </div>
              </React.Fragment>
            )}
          </div>
        </div>
      </div>
    );
  }

  function MarketplaceApp() {
    const [listings, setListings] = useState(SAMPLE_LISTINGS);
    const [view, setView] = useState('browse');
    const [search, setSearch] = useState('');
    const [selected, setSelected] = useState(null);
    const [draft, setDraft] = useState(null);
    const [toast, setToast] = useState('');
    const [loading, setLoading] = useState(true);
    const [apiError, setApiError] = useState('');
    const [apiAvailable, setApiAvailable] = useState(false);

    // Initial load: GET {QAD_API_BASE}/listings. Expected response: an array
    // of listing objects, or { listings: [...] }. Falls back to the bundled
    // sample data if the endpoint isn't there yet, so the page still works.
    useEffect(() => {
      let cancelled = false;
      setLoading(true);
      window.qadApiRequest('/listings')
        .then((data) => {
          if (cancelled) return;
          const fetched = Array.isArray(data) ? data : data && data.listings;
          if (fetched && fetched.length) setListings(fetched);
          setApiAvailable(true);
          setApiError('');
        })
        .catch((err) => {
          if (cancelled) return;
          setApiAvailable(false);
          setApiError(err.message);
          // listings state already holds SAMPLE_LISTINGS as a fallback
        })
        .finally(() => { if (!cancelled) setLoading(false); });
      return () => { cancelled = true; };
    }, []);

    // Once a real API is confirmed reachable, re-query it as the user types
    // so search happens server-side (with debounce) instead of just filtering
    // whatever page of listings is already loaded.
    useEffect(() => {
      if (!apiAvailable) return;
      const t = setTimeout(() => {
        window.qadApiRequest(`/listings?q=${encodeURIComponent(search)}`)
          .then((data) => {
            const fetched = Array.isArray(data) ? data : data && data.listings;
            if (fetched) setListings(fetched);
          })
          .catch(() => { /* keep showing the last known-good list */ });
      }, 300);
      return () => clearTimeout(t);
    }, [search, apiAvailable]);

    useEffect(() => {
      window.marketplaceApi = {
        showBrowse: () => setView('browse'),
        showSell: () => setView('sell'),
        search: (term) => { setSearch(term); setView('browse'); },
      };
      return () => { delete window.marketplaceApi; };
    }, []);

    useEffect(() => {
      if (!toast) return;
      const t = setTimeout(() => setToast(''), 3500);
      return () => clearTimeout(t);
    }, [toast]);

    function handlePaid(paidListing) {
      const newListing = { isNew: true, ...paidListing };
      setListings((prev) => [newListing, ...prev]);
      setDraft(null);
      setView('browse');
      setToast('Your bike is live! It now appears at the top of the listings.');
    }

    return (
      <div className="market">
        <div className="market-tabs">
          <button className={`market-tab ${view === 'browse' ? 'is-active' : ''}`} onClick={() => setView('browse')}>Browse bikes</button>
          <button className={`market-tab ${view === 'sell' ? 'is-active' : ''}`} onClick={() => setView('sell')}>Sell your bike</button>
        </div>

        {toast && <div className="market-empty" style={{ borderColor: 'var(--rust)', borderStyle: 'solid', marginBottom: '1.25rem' }}>{toast}</div>}

        {view === 'browse' ? (
          <ListingGrid listings={listings} search={search} onOpen={setSelected} loading={loading} apiError={apiError} />
        ) : (
          <div className="sell-layout">
            <SellForm onContinueToPayment={setDraft} />
            <FeeCard />
          </div>
        )}

        {selected && <ListingModal listing={selected} onClose={() => setSelected(null)} />}
        {draft && <PaymentModal draft={draft} onClose={() => setDraft(null)} onPaid={handlePaid} />}
      </div>
    );
  }

  ReactDOM.createRoot(document.getElementById('marketplace-root')).render(<MarketplaceApp />);
})();
