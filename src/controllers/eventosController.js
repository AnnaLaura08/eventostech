const eventosModel = require('../models/eventosModel');

exports.getEventos = async (req, res) => { 
  try { 
    const eventos = await eventosModel.findAll(); 
    res.json(eventos);  
  } catch (err) { 
    console.error('Erro ao buscar eventos:', err); 
    res.status(500).json({ error: 'Erro interno ao buscar eventos' }); 
  } 
}; 

exports.searchEventos = async (req, res) => {
  const { filtro } = req.query;
  try {
    let eventos;
    if (filtro) {
      eventos = await eventosModel.findByName(filtro);
    } else {
      eventos = await eventosModel.getAllEventos();
    }
    res.json(eventos);
  } catch (err) {
    console.error('Erro ao buscar eventos:', err);
    res.status(500).json({ error: 'Erro interno ao buscar eventos' });
  }
};

exports.getEventoById = async (req, res) => {
    const { id } = req.params;
    try {
        const evento = await eventosModel.findById(id);
        
        if (!evento || evento.length === 0) {
            return res.status(404).json({ error: 'Evento não encontrado.' });
        }
        
        // Retorna apenas o primeiro item, já que o ID é único
        res.json(evento[0]); 
    } catch (err) {
        console.error('Erro ao buscar evento por ID:', err);
        res.status(500).json({ error: 'Erro interno ao buscar evento' });
    }
};

exports.createEvento = async (req, res) => { 
    const { nome, organizador, data_evento, capacidade, tipo, descricao } = req.body;  
     
    if (!nome || !organizador || !data_evento || !capacidade || !tipo || !descricao) { 
        return res.status(400).json({ error: 'Todos os campos do evento são obrigatórios.' }); 
    } 

    try { 
        const newEvento = await eventosModel.create(nome, organizador, data_evento, capacidade, tipo, descricao); 
        res.status(201).json(newEvento);  
    } catch (err) { 
        console.error('Erro ao criar evento:', err); 
        res.status(500).json({ error: 'Erro interno ao criar evento' }); 
    } 
}; 

exports.updateEvento = async (req, res) => { 
    const id = req.params.id; 
    const { nome, organizador, data_evento, capacidade, tipo, descricao } = req.body;
     
    if (!nome || !organizador || !data_evento || !capacidade || !tipo || !descricao) { 
        return res.status(400).json({ error: 'Todos os campos são necessários para atualização.' }); 
    } 

    try { 
        const updatedEvento = await eventosModel.update(id, nome, organizador, data_evento, capacidade, tipo, descricao); 
         
        if (!updatedEvento) { 
            return res.status(404).json({ error: 'Evento não encontrado.' }); 
        } 

        res.json(updatedEvento);  
    } catch (err) { 
        console.error('Erro ao atualizar evento:', err); 
        res.status(500).json({ error: 'Erro interno ao atualizar evento' }); 
    } 
};

exports.deleteEvento = async (req, res) => {
    const { id } = req.params;

    try {
        const deletedEvento = await eventosModel.delete(id);
        
        if (!deletedEvento) {
            return res.status(404).json({ error: 'Evento não encontrado para exclusão.' });
        }
        
        res.json({ message: 'Evento removido com sucesso', evento: deletedEvento });
    } catch (err) {
        console.error('Erro ao deletar evento:', err);
        res.status(500).json({ error: 'Erro interno ao deletar evento' });
    }
};