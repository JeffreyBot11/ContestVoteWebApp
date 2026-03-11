import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Modal, Badge, Nav } from 'react-bootstrap';
import { FaHeart, FaUpload, FaTrophy, FaStar } from 'react-icons/fa';

export default function Home() {
  const [contestants, setContestants] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newEntry, setNewEntry] = useState({ name: '', photoUrl: '', description: '' });
  const [hasVoted, setHasVoted] = useState(false);
  const [activeTab, setActiveTab] = useState('gallery');

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('contestants');
    const voted = localStorage.getItem('hasVoted');
    if (saved) {
      setContestants(JSON.parse(saved));
    } else {
      // Demo data
      const demo = [
        { id: 1, name: 'Sunset Beach', photoUrl: 'https://picsum.photos/400/300?random=1', description: 'Beautiful sunset at the beach', votes: 12 },
        { id: 2, name: 'Mountain View', photoUrl: 'https://picsum.photos/400/300?random=2', description: 'Morning fog in the mountains', votes: 8 },
        { id: 3, name: 'City Lights', photoUrl: 'https://picsum.photos/400/300?random=3', description: 'Downtown at night', votes: 15 },
      ];
      setContestants(demo);
      localStorage.setItem('contestants', JSON.stringify(demo));
    }
    if (voted) setHasVoted(true);
  }, []);

  // Save to localStorage when contestants change
  const saveContestants = (newContestants) => {
    setContestants(newContestants);
    localStorage.setItem('contestants', JSON.stringify(newContestants));
  };

  const handleVote = (id) => {
    if (hasVoted) {
      alert('You have already voted!');
      return;
    }
    const updated = contestants.map(c => 
      c.id === id ? { ...c, votes: c.votes + 1 } : c
    );
    saveContestants(updated);
    setHasVoted(true);
    localStorage.setItem('hasVoted', 'true');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newEntry.name || !newEntry.photoUrl) {
      alert('Please fill in name and photo URL');
      return;
    }
    const newContestant = {
      id: Date.now(),
      ...newEntry,
      votes: 0
    };
    saveContestants([...contestants, newContestant]);
    setNewEntry({ name: '', photoUrl: '', description: '' });
    setShowModal(false);
  };

  const sortedContestants = [...contestants].sort((a, b) => b.votes - a.votes);

  return (
    <div style={{ background: '#f8f9fa', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '40px 0' }}>
        <Container>
          <h1 className="text-center mb-2">📸 Photo Contest</h1>
          <p className="text-center mb-0" style={{ opacity: 0.9 }}>Vote for your favorite photo!</p>
        </Container>
      </div>

      {/* Tabs */}
      <Container className="mt-4">
        <Nav variant="tabs" activeKey={activeTab} onSelect={setActiveTab}>
          <Nav.Item>
            <Nav.Link eventKey="gallery" style={{ cursor: 'pointer' }}>🏠 Gallery</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link eventKey="leaderboard" style={{ cursor: 'pointer' }}>🏆 Leaderboard</Nav.Link>
          </Nav.Item>
        </Nav>

        {/* Gallery Tab */}
        {activeTab === 'gallery' && (
          <div className="mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4>Current Entries ({contestants.length})</h4>
              <Button variant="primary" onClick={() => setShowModal(true)}>
                <FaUpload className="me-2" /> Submit Photo
              </Button>
            </div>

            <Row>
              {contestants.map((contestant) => (
                <Col key={contestant.id} md={6} lg={4} className="mb-4">
                  <Card className="h-100 shadow-sm" style={{ borderRadius: '12px' }}>
                    <Card.Img 
                      variant="top" 
                      src={contestant.photoUrl} 
                      style={{ height: '200px', objectFit: 'cover' }}
                      onError={(e) => e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'}
                    />
                    <Card.Body>
                      <Card.Title>{contestant.name}</Card.Title>
                      <Card.Text className="text-muted small">{contestant.description}</Card.Text>
                      <div className="d-flex justify-content-between align-items-center">
                        <Badge bg="danger" className="d-flex align-items-center">
                          <FaHeart className="me-1" /> {contestant.votes}
                        </Badge>
                        <Button 
                          variant={hasVoted ? "outline-secondary" : "outline-danger"} 
                          size="sm"
                          onClick={() => handleVote(contestant.id)}
                          disabled={hasVoted}
                        >
                          {hasVoted ? 'Voted' : 'Vote'}
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            {contestants.length === 0 && (
              <div className="text-center py-5">
                <p className="text-muted">No photos yet. Be the first to submit!</p>
              </div>
            )}
          </div>
        )}

        {/* Leaderboard Tab */}
        {activeTab === 'leaderboard' && (
          <div className="mt-4">
            <h4 className="mb-4">🏆 Top Photos</h4>
            {sortedContestants.map((contestant, index) => (
              <Card key={contestant.id} className="mb-3">
                <Card.Body className="d-flex align-items-center">
                  <div className="me-3" style={{ width: '40px', textAlign: 'center' }}>
                    {index === 0 && <FaTrophy size={24} color="#FFD700" />}
                    {index === 1 && <FaTrophy size={24} color="#C0C0C0" />}
                    {index === 2 && <FaTrophy size={24} color="#CD7F32" />}
                    {index > 2 && <span className="text-muted fw-bold">{index + 1}</span>}
                  </div>
                  <img 
                    src={contestant.photoUrl} 
                    alt={contestant.name}
                    style={{ width: '80px', height: '60px', objectFit: 'cover', borderRadius: '8px', marginRight: '15px' }}
                  />
                  <div className="flex-grow-1">
                    <strong>{contestant.name}</strong>
                    <p className="mb-0 text-muted small">{contestant.description}</p>
                  </div>
                  <div className="text-end">
                    <FaHeart className="text-danger me-1" />
                    <strong>{contestant.votes}</strong> votes
                  </div>
                </Card.Body>
              </Card>
            ))}
          </div>
        )}
      </Container>

      {/* Submit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>📸 Submit Your Photo</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Photo Title *</Form.Label>
              <Form.Control 
                type="text" 
                placeholder="e.g., Sunset at the Beach"
                value={newEntry.name}
                onChange={(e) => setNewEntry({...newEntry, name: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Photo URL *</Form.Label>
              <Form.Control 
                type="url" 
                placeholder="https://example.com/your-photo.jpg"
                value={newEntry.photoUrl}
                onChange={(e) => setNewEntry({...newEntry, photoUrl: e.target.value})}
              />
              <Form.Text className="text-muted">
                Use a direct image link (right-click image → Copy Image Address)
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={2}
                placeholder="Tell us about your photo..."
                value={newEntry.description}
                onChange={(e) => setNewEntry({...newEntry, description: e.target.value})}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button variant="primary" type="submit">Submit Photo</Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Footer */}
      <footer className="text-center py-4 mt-5 text-muted">
        <small>Photo Contest App • Built with Next.js</small>
      </footer>
    </div>
  );
}