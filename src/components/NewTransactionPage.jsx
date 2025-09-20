import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { transactionAPI, walletAPI, categoryAPI } from '@/lib/api';
import { ArrowLeft, Save, DollarSign } from 'lucide-react';

const NewTransactionPage = () => {
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    type: 'expense',
    wallet_id: '',
    category_id: '',
    subcategory_id: '',
    transfer_to_wallet_id: '',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });
  
  const [wallets, setWallets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const navigate = useNavigate();

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    loadSubcategories();
  }, [formData.category_id]);

  const loadInitialData = async () => {
    try {
      const [walletsRes, categoriesRes] = await Promise.all([
        walletAPI.getWallets(),
        categoryAPI.getCategories()
      ]);
      
      setWallets(walletsRes.data.wallets);
      setCategories(categoriesRes.data.categories);
      
      // Set default wallet if available
      if (walletsRes.data.wallets.length > 0) {
        setFormData(prev => ({
          ...prev,
          wallet_id: walletsRes.data.wallets[0].id.toString()
        }));
      }
    } catch (error) {
      console.error('Error loading initial data:', error);
      setError('Erro ao carregar dados iniciais');
    }
  };

  const loadSubcategories = () => {
    if (formData.category_id) {
      const selectedCategory = categories.find(cat => cat.id.toString() === formData.category_id);
      if (selectedCategory && selectedCategory.subcategories) {
        setSubcategories(selectedCategory.subcategories);
      } else {
        setSubcategories([]);
      }
    } else {
      setSubcategories([]);
    }
    
    // Reset subcategory when category changes
    setFormData(prev => ({ ...prev, subcategory_id: '' }));
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
    setSuccess('');
  };

  const validateForm = () => {
    if (!formData.description.trim()) {
      setError('Descrição é obrigatória');
      return false;
    }
    
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      setError('Valor deve ser maior que zero');
      return false;
    }
    
    if (!formData.wallet_id) {
      setError('Carteira é obrigatória');
      return false;
    }
    
    if (!formData.category_id) {
      setError('Categoria é obrigatória');
      return false;
    }
    
    if (formData.type === 'transfer' && !formData.transfer_to_wallet_id) {
      setError('Carteira de destino é obrigatória para transferências');
      return false;
    }
    
    if (formData.type === 'transfer' && formData.wallet_id === formData.transfer_to_wallet_id) {
      setError('Carteira de origem e destino devem ser diferentes');
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const submitData = {
        ...formData,
        amount: parseFloat(formData.amount),
        wallet_id: parseInt(formData.wallet_id),
        category_id: parseInt(formData.category_id),
        subcategory_id: formData.subcategory_id ? parseInt(formData.subcategory_id) : null,
        transfer_to_wallet_id: formData.transfer_to_wallet_id ? parseInt(formData.transfer_to_wallet_id) : null,
        notes: formData.notes.trim() || null
      };
      
      await transactionAPI.createTransaction(submitData);
      setSuccess('Transação criada com sucesso!');
      
      // Redirect after success
      setTimeout(() => {
        navigate('/transactions');
      }, 1500);
      
    } catch (error) {
      console.error('Error creating transaction:', error);
      setError(error.response?.data?.error || 'Erro ao criar transação');
    } finally {
      setLoading(false);
    }
  };

  const getTransactionTypeLabel = (type) => {
    switch (type) {
      case 'income':
        return 'Receita';
      case 'expense':
        return 'Despesa';
      case 'transfer':
        return 'Transferência';
      default:
        return type;
    }
  };

  const getCategoriesByType = () => {
    if (formData.type === 'transfer') {
      return categories.filter(cat => cat.type === 'transfer');
    }
    return categories.filter(cat => cat.type === formData.type);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate('/transactions')}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h2 className="text-2xl font-bold">Nova Transação</h2>
          <p className="text-muted-foreground">Adicione uma nova transação financeira</p>
        </div>
      </div>

      {/* Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Detalhes da Transação
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Alerts */}
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            
            {success && (
              <Alert className="border-green-200 bg-green-50 text-green-800">
                <AlertDescription>{success}</AlertDescription>
              </Alert>
            )}

            {/* Transaction Type */}
            <div className="space-y-2">
              <Label>Tipo de Transação</Label>
              <Select value={formData.type} onValueChange={(value) => handleChange('type', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="income">Receita</SelectItem>
                  <SelectItem value="expense">Despesa</SelectItem>
                  <SelectItem value="transfer">Transferência</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Descrição *</Label>
              <Input
                id="description"
                placeholder="Ex: Compra no supermercado"
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                required
              />
            </div>

            {/* Amount */}
            <div className="space-y-2">
              <Label htmlFor="amount">Valor *</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                min="0"
                placeholder="0,00"
                value={formData.amount}
                onChange={(e) => handleChange('amount', e.target.value)}
                required
              />
            </div>

            {/* Date */}
            <div className="space-y-2">
              <Label htmlFor="date">Data</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => handleChange('date', e.target.value)}
              />
            </div>

            {/* Wallet */}
            <div className="space-y-2">
              <Label>Carteira {formData.type === 'transfer' ? 'de Origem' : ''} *</Label>
              <Select value={formData.wallet_id} onValueChange={(value) => handleChange('wallet_id', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione uma carteira" />
                </SelectTrigger>
                <SelectContent>
                  {wallets.map((wallet) => (
                    <SelectItem key={wallet.id} value={wallet.id.toString()}>
                      {wallet.name} - {new Intl.NumberFormat('pt-BR', {
                        style: 'currency',
                        currency: 'BRL'
                      }).format(wallet.balance)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Transfer To Wallet */}
            {formData.type === 'transfer' && (
              <div className="space-y-2">
                <Label>Carteira de Destino *</Label>
                <Select value={formData.transfer_to_wallet_id} onValueChange={(value) => handleChange('transfer_to_wallet_id', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a carteira de destino" />
                  </SelectTrigger>
                  <SelectContent>
                    {wallets
                      .filter(wallet => wallet.id.toString() !== formData.wallet_id)
                      .map((wallet) => (
                        <SelectItem key={wallet.id} value={wallet.id.toString()}>
                          {wallet.name} - {new Intl.NumberFormat('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                          }).format(wallet.balance)}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Category */}
            <div className="space-y-2">
              <Label>Categoria *</Label>
              <Select value={formData.category_id} onValueChange={(value) => handleChange('category_id', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione uma categoria" />
                </SelectTrigger>
                <SelectContent>
                  {getCategoriesByType().map((category) => (
                    <SelectItem key={category.id} value={category.id.toString()}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Subcategory */}
            {subcategories.length > 0 && (
              <div className="space-y-2">
                <Label>Subcategoria</Label>
                <Select value={formData.subcategory_id} onValueChange={(value) => handleChange('subcategory_id', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione uma subcategoria (opcional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Nenhuma subcategoria</SelectItem>
                    {subcategories.map((subcategory) => (
                      <SelectItem key={subcategory.id} value={subcategory.id.toString()}>
                        {subcategory.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">Observações</Label>
              <Textarea
                id="notes"
                placeholder="Observações adicionais (opcional)"
                value={formData.notes}
                onChange={(e) => handleChange('notes', e.target.value)}
                rows={3}
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <Button type="submit" disabled={loading} className="flex-1">
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Salvando...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Salvar Transação
                  </>
                )}
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => navigate('/transactions')}
                disabled={loading}
              >
                Cancelar
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default NewTransactionPage;
