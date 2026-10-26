import { useEffect, useState } from 'react'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { Button } from '../../../../../shared/ui/Button'
import { TextField } from '../../../../../shared/ui/TextField'
import { addressSchema, profileSchema } from '../../model/validation'
import styles from './AccountForms.module.css'

export function ProfileForm({ initialData, saving, onSubmit }) {
  const [photo, setPhoto] = useState(null)
  const [preview, setPreview] = useState(initialData?.image_url || '')

  useEffect(() => {
    if (!photo) return undefined
    const url = URL.createObjectURL(photo)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [photo])

  return <Formik
    enableReinitialize
    initialValues={{ name: initialData?.name || '', phone: initialData?.phone || '' }}
    validationSchema={profileSchema}
    onSubmit={values => onSubmit({ ...values, photo })}
  >
    {({ errors, touched }) => <Form className={styles.form}>
      <div className={styles.photoRow}>
        <img className={styles.avatar} src={preview || 'https://images.pexels.com/photos/28216688/pexels-photo-28216688.png'} alt="Prévia da foto de perfil" />
        <label className={styles.fileLabel} htmlFor="account-photo">Foto de perfil
          <input id="account-photo" type="file" accept="image/*" onChange={event => setPhoto(event.currentTarget.files?.[0] || null)} />
        </label>
      </div>
      <TextField id="profile-name" name="name" label="Nome" autoComplete="name" error={touched.name && errors.name} as={Field} />
      <TextField id="profile-phone" name="phone" label="Telefone celular" type="tel" autoComplete="tel" inputMode="numeric" error={touched.phone && errors.phone} as={Field} />
      <ErrorMessage name="name" component="span" className={styles.srOnly} />
      <Button type="submit" disabled={saving}>{saving ? 'Salvando…' : 'Salvar perfil'}</Button>
    </Form>}
  </Formik>
}

export function AddressForm({ initialData, saving, onSubmit }) {
  const fields = [
    ['cep', 'CEP', 'postal-code'], ['street', 'Rua', 'address-line1'], ['number', 'Número', ''],
    ['complement', 'Complemento (opcional)', 'address-line2'], ['neighborhood', 'Bairro', 'address-level3'],
    ['city', 'Cidade', 'address-level2'], ['state', 'Estado (UF)', 'address-level1'],
  ]
  const initialValues = Object.fromEntries(fields.map(([name]) => [name, initialData?.[name] || '']))

  return <Formik enableReinitialize initialValues={initialValues} validationSchema={addressSchema} onSubmit={onSubmit}>
    {({ errors, touched }) => <Form className={`${styles.form} ${styles.addressForm}`}>
      <p className={styles.formHint}>Preencha o endereço de entrega. O CEP não será consultado automaticamente em serviços externos.</p>
      {fields.map(([name, label, autoComplete]) => <TextField
        key={name}
        id={`address-${name}`}
        name={name}
        label={label}
        autoComplete={autoComplete || undefined}
        inputMode={name === 'cep' ? 'numeric' : undefined}
        maxLength={name === 'cep' ? 8 : undefined}
        error={touched[name] && errors[name]}
        as={Field}
      />)}
      <Button type="submit" disabled={saving}>{saving ? 'Salvando…' : 'Salvar endereço'}</Button>
    </Form>}
  </Formik>
}
