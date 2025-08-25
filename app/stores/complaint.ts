import { defineStore } from 'pinia'

export const useComplaintStore = defineStore('complaint', {
  state: () => ({
    email: '' as string,
    trackingCode: '' as string,
  }),
  actions: {
    setComplaint(email: string, trackingCode: string) {
      this.email = email
      this.trackingCode = trackingCode
    },
    resetComplaint() {
      this.email = ''
      this.trackingCode = ''
    }
  }
})
