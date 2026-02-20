import { useState } from 'react';
import gitLogo from '../assets/github.png';
import Input from '../components/Input';
import Button from '../components/Button';
import ItemRepo from '../components/ItemRepo';
import { api } from '../services/api';
import { Container } from './styles';

function App() {
  const [currentRepo, setCurrentRepo] = useState('');
  const [repos, setRepos] = useState([]);

  // Buscar repositório
  const handleSearchRepo = async () => {
    if (!currentRepo) return;

    try {
      const { data } = await api.get(`repos/${currentRepo}`);

      const isExist = repos.find(repo => repo.id === data.id);

      if (!isExist) {
        setRepos(prev => [...prev, data]);
      }

      setCurrentRepo('');
    } catch (error) {
      alert('Repositório não encontrado');
    }
  };

  // Remover repositório
  const handleRemoveRepo = (id) => {
    const newRepos = repos.filter(repo => repo.id !== id);
    setRepos(newRepos);
  };

  return (
    <Container>
      <img src={gitLogo} width={72} height={72} alt="github logo" />

      <Input
        value={currentRepo}
        onChange={(e) => setCurrentRepo(e.target.value)}
      />

      <Button onClick={handleSearchRepo} />

      {repos.map(repo => (
        <ItemRepo
          key={repo.id}
          repo={repo}
          handleRemoveRepo={handleRemoveRepo}
        />
      ))}
    </Container>
  );
}

export default App;