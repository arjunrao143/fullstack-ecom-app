import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  User, Palette, Bell, Shield, MapPin, Lock,
  Sun, Moon, Monitor, Save, RotateCcw, Trash2, LogOut,
  Check, Plus, Pencil, ChevronRight, Eye, EyeOff, Loader,
  AlertCircle
} from 'lucide-react';
import toast from 'react-hot-toast';
import { selectCurrentUser, logout as logoutAction, setCredentials, updateUser } from '../../features/auth/authSlice';
import { userService } from '../../services/userService';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';

// ─── Helpers ─────────────────────────────────────────────────────────────────
const Toggle = ({ checked, onChange, label, desc, loading }) => (
  <div className="flex items-center justify-between py-4 border-b border-gray-100 last:border-b-0 dark:border-gray-700">
    <div>
      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{label}</p>
      {desc && <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{desc}</p>}
    </div>
    <button
      onClick={onChange}
      disabled={loading}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none disabled:opacity-60 ${checked ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-600'}`}
    >
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  </div>
);

const TabBtn = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all duration-150 ${active ? 'bg-primary-50 text-primary-700 font-semibold dark:bg-primary-900/20 dark:text-primary-400' : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700/50'}`}
  >
    <Icon className={`w-5 h-5 flex-shrink-0 ${active ? 'text-primary-600' : 'text-gray-400'}`} />
    <span className="text-sm">{label}</span>
    {active && <ChevronRight className="w-4 h-4 ml-auto text-primary-400" />}
  </button>
);

const Card = ({ title, children }) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-5 dark:bg-gray-800 dark:border-gray-700">
    {title && <h3 className="text-base font-semibold text-gray-800 mb-4 dark:text-gray-100">{title}</h3>}
    {children}
  </div>
);

const PageLoader = () => (
  <Card>
    <div className="flex items-center justify-center py-12">
      <Loader className="w-6 h-6 animate-spin text-primary-500" />
      <span className="ml-2 text-gray-500 text-sm">Loading...</span>
    </div>
  </Card>
);

// ─── Profile Tab ─────────────────────────────────────────────────────────────
const profileSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().optional(),
  email: z.string().email('Invalid email address'),
  phone: z.string().regex(/^\d{10}$/, 'Phone number must be exactly 10 digits').optional().or(z.literal('')),
  image: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
});

const ProfileTab = ({ user, dispatch }) => {
  const [saving, setSaving] = useState(false);
  
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      image: '',
    },
  });

  useEffect(() => {
    if (user) {
      setValue('firstName', user.firstName || '');
      setValue('lastName', user.lastName || '');
      setValue('email', user.email || '');
      setValue('phone', user.phone || '');
      setValue('image', user.image || '');
    }
  }, [user, setValue]);

  const handleSave = async (data) => {
    setSaving(true);
    try {
      const updated = await userService.updateProfile(data);
      dispatch(setCredentials({ user: updated, token: updated.token }));
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally { setSaving(false); }
  };

  return (
    <>
      <Card title="Personal Information">
        <form onSubmit={handleSubmit(handleSave)}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Input
                label="First Name"
                {...register('firstName')}
                className={errors.firstName ? 'input-error' : ''}
                placeholder="John"
              />
              {errors.firstName && <span className="text-xs text-red-500 mt-1">{errors.firstName.message}</span>}
            </div>
            <div>
              <Input
                label="Last Name"
                {...register('lastName')}
                placeholder="Doe"
              />
            </div>
            <div>
              <Input
                label="Email Address"
                type="email"
                {...register('email')}
                className={errors.email ? 'input-error' : ''}
                placeholder="john@example.com"
              />
              {errors.email && <span className="text-xs text-red-500 mt-1">{errors.email.message}</span>}
            </div>
            <div>
              <Input
                label="Phone Number"
                {...register('phone')}
                placeholder="+91 98765 43210"
              />
            </div>
            <div className="sm:col-span-2">
              <Input
                label="Profile Picture URL"
                {...register('image')}
                className={errors.image ? 'input-error' : ''}
                placeholder="https://example.com/my-photo.jpg"
              />
              {errors.image && <span className="text-xs text-red-500 mt-1">{errors.image.message}</span>}
              <p className="text-xs text-gray-400 mt-1">Found a nice picture online? Paste the link here.</p>
            </div>
          </div>
          <Button type="submit" className="mt-5" disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </form>
      </Card>
      <Card title="Account Info">
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <div><p className="text-sm font-medium text-gray-700">Account Type</p><p className="text-xs text-gray-400">Standard Customer Account</p></div>
            <span className="text-xs bg-primary-100 text-primary-700 font-semibold px-3 py-1 rounded-full">Active</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <p className="text-sm font-medium text-gray-700">Registered Email</p>
            <p className="text-xs text-gray-500 font-mono">{user?.email}</p>
          </div>
        </div>
      </Card>
    </>
  );
};

// ─── Password Tab ─────────────────────────────────────────────────────────────
const passwordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(6, 'Password must be at least 6 characters')
    .regex(/(?=.*[A-Z])/, 'One uppercase letter')
    .regex(/(?=.*\d)/, 'One number'),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

const PasswordTab = () => {
  const [saving, setSaving] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(passwordSchema),
    mode: 'onTouched',
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const newPassword = watch('newPassword');

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      await userService.changePassword(data.currentPassword, data.newPassword);
      toast.success('Password changed successfully!');
      reset();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally { setSaving(false); }
  };

  return (
    <Card title="Change Password">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
        <div>
          <Input
            label="Current Password"
            type="password"
            {...register('currentPassword')}
            className={errors.currentPassword ? 'input-error' : ''}
            placeholder="••••••••"
          />
          {errors.currentPassword && <span className="text-xs text-red-500 mt-1">{errors.currentPassword.message}</span>}
        </div>
        
        <div>
          <Input
            label="New Password"
            type="password"
            {...register('newPassword')}
            className={errors.newPassword ? 'input-error' : ''}
            placeholder="••••••••"
          />
          {errors.newPassword && <span className="text-xs text-red-500 mt-1">{errors.newPassword.message}</span>}
        </div>

        <div>
          <Input
            label="Confirm New Password"
            type="password"
            {...register('confirmPassword')}
            className={errors.confirmPassword ? 'input-error' : ''}
            placeholder="••••••••"
          />
          {errors.confirmPassword && <span className="text-xs text-red-500 mt-1">{errors.confirmPassword.message}</span>}
        </div>

        {newPassword && (
          <div className="space-y-1">
            {[
              { ok: newPassword.length >= 6, label: 'At least 6 characters' },
              { ok: /[A-Z]/.test(newPassword), label: 'One uppercase letter' },
              { ok: /[0-9]/.test(newPassword), label: 'One number' },
            ].map(({ ok, label }) => (
              <div key={label} className={`flex items-center space-x-2 text-xs ${ok ? 'text-green-600' : 'text-gray-400'}`}>
                <Check className={`w-3.5 h-3.5 ${ok ? 'opacity-100' : 'opacity-30'}`} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        )}

        <Button type="submit" disabled={saving || !isValid}>
          {saving ? 'Changing Password...' : 'Change Password'}
        </Button>
      </form>
    </Card>
  );
};

// ─── Addresses Tab ────────────────────────────────────────────────────────────
const emptyAddr = { street: '', city: '', state: '', zipCode: '', country: 'India', isDefault: false };

const AddressForm = ({ initial = emptyAddr, onSave, onCancel, loading }) => {
  const [form, setForm] = useState(initial);
  return (
    <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          { label: 'Street Address', key: 'street', full: true },
          { label: 'City', key: 'city' }, { label: 'State', key: 'state' },
          { label: 'ZIP Code', key: 'zipCode' }, { label: 'Country', key: 'country' },
        ].map(({ label, key, full }) => (
          <div key={key} className={full ? 'sm:col-span-2' : ''}>
            <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
            <input value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} placeholder={label}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all" />
          </div>
        ))}
      </div>
      <label className="flex items-center space-x-2 cursor-pointer">
        <input type="checkbox" checked={form.isDefault} onChange={(e) => setForm({ ...form, isDefault: e.target.checked })}
          className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
        <span className="text-sm text-gray-600">Set as default address</span>
      </label>
      <div className="flex space-x-2 pt-1">
        <button onClick={() => onSave(form)} disabled={loading}
          className="flex items-center space-x-1 bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors disabled:opacity-60">
          {loading ? <Loader className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
          <span>Save Address</span>
        </button>
        <button onClick={onCancel} className="px-4 py-2 rounded-lg text-sm text-gray-600 border border-gray-200 hover:bg-gray-100 transition-colors">Cancel</button>
      </div>
    </div>
  );
};

const AddressesTab = () => {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    userService.getProfile()
      .then((data) => setAddresses(data.shippingAddresses || []))
      .catch(() => toast.error('Failed to load addresses'))
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = async (form) => {
    if (!form.street || !form.city) { toast.error('Street and city are required'); return; }
    setSaving(true);
    try {
      const updated = await userService.addShippingAddress(form);
      setAddresses(updated); setAdding(false); toast.success('Address added!');
    } catch { toast.error('Failed to add address'); }
    finally { setSaving(false); }
  };

  const handleUpdate = async (id, form) => {
    setSaving(true);
    try {
      const updated = await userService.updateShippingAddress(id, form);
      setAddresses(updated); setEditingId(null); toast.success('Address updated!');
    } catch { toast.error('Failed to update address'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      const result = await userService.deleteShippingAddress(id);
      setAddresses(result.addresses || addresses.filter(a => a._id !== id));
      toast.success('Address removed');
    } catch { toast.error('Failed to delete address'); }
  };

  if (loading) return <PageLoader />;

  return (
    <Card title="Shipping Addresses">
      <div className="space-y-3 mb-4">
        {addresses.length === 0 && !adding && (
          <div className="text-center py-8 text-gray-400">
            <MapPin className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p className="text-sm">No addresses saved yet.</p>
          </div>
        )}
        {addresses.map((addr) => (
          <div key={addr._id}>
            {editingId === addr._id ? (
              <AddressForm initial={addr} onSave={(form) => handleUpdate(addr._id, form)} onCancel={() => setEditingId(null)} loading={saving} />
            ) : (
              <div className={`flex items-start justify-between p-4 rounded-xl border ${addr.isDefault ? 'border-primary-200 bg-primary-50' : 'border-gray-100 bg-gray-50'}`}>
                <div className="flex items-start space-x-3">
                  <MapPin className={`w-4 h-4 mt-0.5 flex-shrink-0 ${addr.isDefault ? 'text-primary-500' : 'text-gray-400'}`} />
                  <div>
                    <p className="text-sm font-medium text-gray-800">{addr.street}</p>
                    <p className="text-xs text-gray-500">{addr.city}, {addr.state} {addr.zipCode}</p>
                    <p className="text-xs text-gray-500">{addr.country}</p>
                    {addr.isDefault && <span className="text-xs text-primary-600 font-semibold mt-1 inline-block">✓ Default</span>}
                  </div>
                </div>
                <div className="flex space-x-1 flex-shrink-0">
                  <button onClick={() => setEditingId(addr._id)} className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"><Pencil className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(addr._id)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            )}
          </div>
        ))}
        {adding && <AddressForm onSave={handleAdd} onCancel={() => setAdding(false)} loading={saving} />}
      </div>
      {!adding && !editingId && (
        <button onClick={() => setAdding(true)}
          className="flex items-center space-x-2 text-sm text-primary-600 hover:text-primary-700 font-medium border border-primary-200 hover:border-primary-300 px-4 py-2.5 rounded-xl transition-all hover:bg-primary-50">
          <Plus className="w-4 h-4" /><span>Add New Address</span>
        </button>
      )}
    </Card>
  );
};

// ─── Appearance Tab ───────────────────────────────────────────────────────────
const AppearanceTab = ({ prefs, onPrefChange }) => {
  const themes = [
    { value: 'light', label: 'Light', icon: Sun, desc: 'Clean white interface' },
    { value: 'dark', label: 'Dark', icon: Moon, desc: 'Easy on the eyes' },
    { value: 'system', label: 'System', icon: Monitor, desc: 'Follows your device' },
  ];
  const languages = [
    { value: 'en', label: '🇬🇧 English' }, { value: 'hi', label: '🇮🇳 Hindi' },
    { value: 'mr', label: '🇮🇳 Marathi' }, { value: 'gu', label: '🇮🇳 Gujarati' },
    { value: 'ta', label: '🇮🇳 Tamil' },
  ];
  const currencies = [
    { value: 'INR', label: '₹ Indian Rupee (INR)' }, { value: 'USD', label: '$ US Dollar (USD)' },
    { value: 'EUR', label: '€ Euro (EUR)' }, { value: 'GBP', label: '£ British Pound (GBP)' },
  ];

  return (
    <>
      <Card title="Theme">
        <div className="grid grid-cols-3 gap-3">
          {themes.map(({ value, label, icon: Icon, desc }) => (
            <button key={value} onClick={() => onPrefChange({ theme: value })}
              className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all ${prefs.theme === value ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-gray-300 bg-white'}`}>
              <Icon className={`w-6 h-6 mb-2 ${prefs.theme === value ? 'text-primary-600' : 'text-gray-400'}`} />
              <span className={`text-sm font-semibold ${prefs.theme === value ? 'text-primary-700' : 'text-gray-700'}`}>{label}</span>
              <span className="text-xs text-gray-400 mt-0.5 text-center">{desc}</span>
              {prefs.theme === value && <span className="mt-2 w-5 h-5 bg-primary-600 rounded-full flex items-center justify-center"><Check className="w-3 h-3 text-white" /></span>}
            </button>
          ))}
        </div>
      </Card>
      <Card title="Language & Currency">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wide">Language</label>
            <select value={prefs.language} onChange={(e) => onPrefChange({ language: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none bg-white">
              {languages.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wide">Currency</label>
            <select value={prefs.currency} onChange={(e) => onPrefChange({ currency: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none bg-white">
              {currencies.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </div>
        </div>
      </Card>
    </>
  );
};

// ─── Notifications Tab ────────────────────────────────────────────────────────
const NotificationsTab = ({ prefs, onPrefChange, savingKey }) => {
  const notifs = [
    { key: 'email', label: 'Email Notifications', desc: 'Receive updates via email' },
    { key: 'sms', label: 'SMS Notifications', desc: 'Get text messages for important updates' },
    { key: 'push', label: 'Push Notifications', desc: 'Browser push notifications' },
    { key: 'orderUpdates', label: 'Order Updates', desc: 'Shipping, delivery, and order status changes' },
    { key: 'promotions', label: 'Promotions & Offers', desc: 'Deals, discounts, and special offers' },
    { key: 'newsletter', label: 'Newsletter', desc: 'Weekly shopping tips and new arrivals' },
  ];
  return (
    <Card title="Notification Preferences">
      <p className="text-xs text-gray-400 mb-3">Changes are saved automatically to your account.</p>
      {notifs.map(({ key, label, desc }) => (
        <Toggle key={key}
          checked={prefs.notifications?.[key] ?? false}
          onChange={() => onPrefChange({ notifications: { ...prefs.notifications, [key]: !prefs.notifications?.[key] } })}
          label={label} desc={desc}
          loading={savingKey === `notif_${key}`}
        />
      ))}
    </Card>
  );
};

// ─── Privacy Tab ──────────────────────────────────────────────────────────────
const PrivacyTab = ({ prefs, onPrefChange, onLogout, onReset }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleDeleteAccount = async () => {
    setDeleteLoading(true);
    try {
      await userService.deleteAccount();
      toast.success('Account deleted');
      onLogout();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete account');
      setShowDeleteConfirm(false);
    } finally { setDeleteLoading(false); }
  };

  const privacyItems = [
    { key: 'showProfile', label: 'Public Profile', desc: 'Allow others to see your profile information' },
    { key: 'shareUsageData', label: 'Share Usage Data', desc: 'Help us improve by sharing anonymous usage data' },
  ];

  return (
    <>
      <Card title="Privacy Settings">
        <p className="text-xs text-gray-400 mb-3">Changes are saved automatically to your account.</p>
        {privacyItems.map(({ key, label, desc }) => (
          <Toggle key={key}
            checked={prefs.privacy?.[key] ?? false}
            onChange={() => onPrefChange({ privacy: { ...prefs.privacy, [key]: !prefs.privacy?.[key] } })}
            label={label} desc={desc}
          />
        ))}
      </Card>
      <Card title="Account Actions">
        <div className="space-y-3">
          <button onClick={onReset}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors text-left">
            <RotateCcw className="w-5 h-5 text-gray-400" />
            <div><p className="text-sm font-medium text-gray-700">Reset All Preferences</p><p className="text-xs text-gray-400">Restore notification and privacy settings to defaults</p></div>
          </button>
          <button onClick={onLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl border border-orange-200 hover:bg-orange-50 transition-colors text-left">
            <LogOut className="w-5 h-5 text-orange-500" />
            <div><p className="text-sm font-medium text-orange-700">Sign Out</p><p className="text-xs text-orange-400">Sign out from your account on this device</p></div>
          </button>
          {!showDeleteConfirm ? (
            <button onClick={() => setShowDeleteConfirm(true)}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl border border-red-200 hover:bg-red-50 transition-colors text-left">
              <Trash2 className="w-5 h-5 text-red-500" />
              <div><p className="text-sm font-medium text-red-700">Delete Account</p><p className="text-xs text-red-400">Permanently delete your account and all data</p></div>
            </button>
          ) : (
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-sm font-semibold text-red-700 mb-1">Are you absolutely sure?</p>
              <p className="text-xs text-red-500 mb-3">This will permanently delete your account, orders, and all data. This cannot be undone.</p>
              <div className="flex space-x-2">
                <button onClick={handleDeleteAccount} disabled={deleteLoading}
                  className="flex-1 flex items-center justify-center space-x-1 bg-red-600 text-white text-sm py-2 rounded-lg hover:bg-red-700 transition-colors font-medium disabled:opacity-60">
                  {deleteLoading && <Loader className="w-4 h-4 animate-spin" />}
                  <span>{deleteLoading ? 'Deleting...' : 'Yes, Delete My Account'}</span>
                </button>
                <button onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 bg-white border border-gray-200 text-gray-700 text-sm py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium">Cancel</button>
              </div>
            </div>
          )}
        </div>
      </Card>
    </>
  );
};

// ─── Main Settings Page ───────────────────────────────────────────────────────
const defaultPrefs = {
  theme: 'light', language: 'en', currency: 'INR',
  notifications: { email: true, sms: false, push: true, orderUpdates: true, promotions: false, newsletter: false },
  privacy: { showProfile: true, shareUsageData: false },
};

export const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [prefs, setPrefs] = useState(defaultPrefs);
  const [prefsLoading, setPrefsLoading] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectCurrentUser);

  // Load preferences from DB on mount
  useEffect(() => {
    userService.getProfile()
      .then((data) => {
        if (data.preferences) {
          setPrefs({ ...defaultPrefs, ...data.preferences,
            notifications: { ...defaultPrefs.notifications, ...data.preferences.notifications },
            privacy: { ...defaultPrefs.privacy, ...data.preferences.privacy },
          });
        }
      })
      .catch(() => {})
      .finally(() => setPrefsLoading(false));
  }, []);

  // Save preferences to DB whenever they change
  const handlePrefChange = useCallback(async (patch) => {
    const updated = { ...prefs, ...patch,
      notifications: patch.notifications ? { ...prefs.notifications, ...patch.notifications } : prefs.notifications,
      privacy: patch.privacy ? { ...prefs.privacy, ...patch.privacy } : prefs.privacy,
    };
    setPrefs(updated); // optimistic update
    try {
      await userService.updatePreferences(patch);
      // Dispatch update to Redux to reflect changes globally
      if (user) {
        const updatedUser = { ...user, preferences: { ...user.preferences, ...patch,
            notifications: patch.notifications ? { ...user.preferences?.notifications, ...patch.notifications } : user.preferences?.notifications,
            privacy: patch.privacy ? { ...user.preferences?.privacy, ...patch.privacy } : user.preferences?.privacy,
          }
        };
        dispatch(updateUser(updatedUser));
      }
      toast.success('Preference saved', { duration: 1500, id: 'pref-save' });
    } catch {
      setPrefs(prefs); // revert on error
      toast.error('Failed to save preference');
    }
  }, [prefs, user, dispatch]);

  const handleLogout = () => {
    dispatch(logoutAction());
    navigate('/login');
    toast.success('Signed out successfully');
  };

  const handleReset = async () => {
    const resetPrefs = {
      theme: 'light', language: 'en', currency: 'INR',
      notifications: { email: true, sms: false, push: true, orderUpdates: true, promotions: false, newsletter: false },
      privacy: { showProfile: true, shareUsageData: false },
    };
    setPrefs(resetPrefs);
    try {
      await userService.updatePreferences(resetPrefs);
      if (user) {
        const updatedUser = { ...user, preferences: resetPrefs };
        dispatch(updateUser(updatedUser));
      }
      toast.success('Preferences reset to defaults');
    } catch { toast.error('Failed to reset preferences'); }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'password', label: 'Password', icon: Lock },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy & Security', icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white border-b border-gray-200 dark:bg-gray-800 dark:border-gray-700">
        <div className="container mx-auto px-4 py-6 max-w-5xl">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
          <p className="text-gray-500 text-sm mt-1 dark:text-gray-400">Manage your account and application preferences</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <aside className="md:w-60 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-4 text-center dark:bg-gray-800 dark:border-gray-700">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3 overflow-hidden">
                {user?.image ? (
                  <img src={user.image} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-2xl font-bold text-primary-600">{user?.firstName?.[0]?.toUpperCase() || '?'}</span>
                )}
              </div>
              <p className="font-semibold text-gray-800 text-sm dark:text-gray-100">{user?.firstName} {user?.lastName}</p>
              <p className="text-xs text-gray-400 truncate">{user?.email}</p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-2 space-y-1 dark:bg-gray-800 dark:border-gray-700">
              {tabs.map((tab) => (
                <TabBtn key={tab.id} icon={tab.icon} label={tab.label} active={activeTab === tab.id} onClick={() => setActiveTab(tab.id)} />
              ))}
            </div>
          </aside>

          {/* Content */}
          <main className="flex-1 min-w-0">
            {activeTab === 'profile'       && <ProfileTab user={user} dispatch={dispatch} />}
            {activeTab === 'password'      && <PasswordTab />}
            {activeTab === 'addresses'     && <AddressesTab />}
            {activeTab === 'appearance'    && (prefsLoading ? <PageLoader /> : <AppearanceTab prefs={prefs} onPrefChange={handlePrefChange} />)}
            {activeTab === 'notifications' && (prefsLoading ? <PageLoader /> : <NotificationsTab prefs={prefs} onPrefChange={handlePrefChange} />)}
            {activeTab === 'privacy'       && (prefsLoading ? <PageLoader /> : <PrivacyTab prefs={prefs} onPrefChange={handlePrefChange} onLogout={handleLogout} onReset={handleReset} />)}
          </main>
        </div>
      </div>
    </div>
  );
};
