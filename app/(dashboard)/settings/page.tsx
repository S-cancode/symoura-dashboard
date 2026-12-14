"use client";

import { useState } from "react";
import { Header } from "@/components/layout";
import { Card, CardHeader, Badge, Button } from "@/components/ui";
import {
  SettingsSidebar,
  UserTable,
  Toggle,
  InputField,
  Dropdown,
} from "@/components/settings";
import { mockSettings, formatDateTime } from "@/lib/mock-data";

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("general");
  const [settings, setSettings] = useState(mockSettings);

  return (
    <div>
      <Header title="Settings" subtitle="Configure your automation preferences" />

      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <SettingsSidebar
                activeSection={activeSection}
                onSectionChange={setActiveSection}
              />
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* General Section */}
            {activeSection === "general" && (
              <>
                <Card>
                  <CardHeader
                    title="Company Information"
                    subtitle="Update your company details"
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <InputField
                      label="Company Name"
                      value={settings.general.companyName}
                      onChange={(v) =>
                        setSettings({
                          ...settings,
                          general: { ...settings.general, companyName: v },
                        })
                      }
                    />
                    <InputField
                      label="VAT Number"
                      value={settings.general.vatNumber}
                      onChange={(v) =>
                        setSettings({
                          ...settings,
                          general: { ...settings.general, vatNumber: v },
                        })
                      }
                    />
                    <div className="md:col-span-2">
                      <InputField
                        label="Address"
                        value={settings.general.address}
                        onChange={(v) =>
                          setSettings({
                            ...settings,
                            general: { ...settings.general, address: v },
                          })
                        }
                      />
                    </div>
                  </div>
                </Card>

                <Card>
                  <CardHeader title="Regional Settings" />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <Dropdown
                      label="Currency"
                      value={settings.general.currency}
                      onChange={(v) =>
                        setSettings({
                          ...settings,
                          general: { ...settings.general, currency: v },
                        })
                      }
                      options={[
                        { value: "GBP", label: "GBP (£)" },
                        { value: "EUR", label: "EUR (€)" },
                        { value: "USD", label: "USD ($)" },
                      ]}
                    />
                    <Dropdown
                      label="Date Format"
                      value={settings.general.dateFormat}
                      onChange={(v) =>
                        setSettings({
                          ...settings,
                          general: { ...settings.general, dateFormat: v },
                        })
                      }
                      options={[
                        { value: "DD/MM/YYYY", label: "DD/MM/YYYY" },
                        { value: "MM/DD/YYYY", label: "MM/DD/YYYY" },
                        { value: "YYYY-MM-DD", label: "YYYY-MM-DD" },
                      ]}
                    />
                    <Dropdown
                      label="Time Zone"
                      value={settings.general.timeZone}
                      onChange={(v) =>
                        setSettings({
                          ...settings,
                          general: { ...settings.general, timeZone: v },
                        })
                      }
                      options={[
                        { value: "Europe/London", label: "London (GMT)" },
                        { value: "Europe/Paris", label: "Paris (CET)" },
                        { value: "America/New_York", label: "New York (EST)" },
                      ]}
                    />
                    <Dropdown
                      label="Language"
                      value={settings.general.language}
                      onChange={(v) =>
                        setSettings({
                          ...settings,
                          general: { ...settings.general, language: v },
                        })
                      }
                      options={[
                        { value: "en-GB", label: "English (UK)" },
                        { value: "en-US", label: "English (US)" },
                      ]}
                    />
                  </div>
                </Card>
              </>
            )}

            {/* Automation Rules Section */}
            {activeSection === "automation" && (
              <>
                <Card>
                  <CardHeader
                    title="Auto-Approval Rules"
                    subtitle="Configure automatic invoice approval settings"
                  />
                  <div className="space-y-4 mt-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          Enable Auto-Approval
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Automatically approve invoices that meet criteria
                        </p>
                      </div>
                      <Toggle
                        enabled={settings.automation.autoApproval.enabled}
                        onChange={(v) =>
                          setSettings({
                            ...settings,
                            automation: {
                              ...settings.automation,
                              autoApproval: {
                                ...settings.automation.autoApproval,
                                enabled: v,
                              },
                            },
                          })
                        }
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-2">
                        Amount Threshold: £{settings.automation.autoApproval.amountThreshold.toLocaleString()}
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="10000"
                        step="500"
                        value={settings.automation.autoApproval.amountThreshold}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            automation: {
                              ...settings.automation,
                              autoApproval: {
                                ...settings.automation.autoApproval,
                                amountThreshold: Number(e.target.value),
                              },
                            },
                          })
                        }
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>£0</span>
                        <span>£10,000</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          Require Approved Supplier
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Only auto-approve invoices from approved suppliers
                        </p>
                      </div>
                      <Toggle
                        enabled={settings.automation.autoApproval.requireApprovedSupplier}
                        onChange={(v) =>
                          setSettings({
                            ...settings,
                            automation: {
                              ...settings.automation,
                              autoApproval: {
                                ...settings.automation.autoApproval,
                                requireApprovedSupplier: v,
                              },
                            },
                          })
                        }
                      />
                    </div>
                  </div>
                </Card>

                <Card>
                  <CardHeader title="Duplicate Detection" />
                  <div className="space-y-4 mt-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          Enable Duplicate Detection
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Flag potential duplicate invoices
                        </p>
                      </div>
                      <Toggle
                        enabled={settings.automation.duplicateDetection.enabled}
                        onChange={(v) =>
                          setSettings({
                            ...settings,
                            automation: {
                              ...settings.automation,
                              duplicateDetection: {
                                ...settings.automation.duplicateDetection,
                                enabled: v,
                              },
                            },
                          })
                        }
                      />
                    </div>

                    <Dropdown
                      label="Detection Window"
                      value={String(settings.automation.duplicateDetection.windowDays)}
                      onChange={(v) =>
                        setSettings({
                          ...settings,
                          automation: {
                            ...settings.automation,
                            duplicateDetection: {
                              ...settings.automation.duplicateDetection,
                              windowDays: Number(v),
                            },
                          },
                        })
                      }
                      options={[
                        { value: "7", label: "7 days" },
                        { value: "14", label: "14 days" },
                        { value: "30", label: "30 days" },
                        { value: "60", label: "60 days" },
                      ]}
                    />
                  </div>
                </Card>
              </>
            )}

            {/* Validation Section */}
            {activeSection === "validation" && (
              <Card>
                <CardHeader
                  title="VAT Validation"
                  subtitle="Configure VAT calculation rules"
                />
                <div className="space-y-4 mt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Strict VAT Validation
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Reject invoices with VAT calculation errors
                      </p>
                    </div>
                    <Toggle
                      enabled={settings.validation.vatValidation.strict}
                      onChange={(v) =>
                        setSettings({
                          ...settings,
                          validation: {
                            ...settings.validation,
                            vatValidation: {
                              ...settings.validation.vatValidation,
                              strict: v,
                            },
                          },
                        })
                      }
                    />
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-900 mb-2">
                      Accepted VAT Rates
                    </p>
                    <div className="flex gap-4">
                      {[0, 5, 20].map((rate) => (
                        <div key={rate} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={settings.validation.vatValidation.acceptedRates.includes(rate)}
                            onChange={(e) => {
                              const rates = e.target.checked
                                ? [...settings.validation.vatValidation.acceptedRates, rate]
                                : settings.validation.vatValidation.acceptedRates.filter((r) => r !== rate);
                              setSettings({
                                ...settings,
                                validation: {
                                  ...settings.validation,
                                  vatValidation: {
                                    ...settings.validation.vatValidation,
                                    acceptedRates: rates,
                                  },
                                },
                              });
                            }}
                            className="rounded border-gray-300 text-[#1A3D5C] focus:ring-[#1A3D5C]"
                          />
                          <label className="text-sm text-gray-700">{rate}%</label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Notifications Section */}
            {activeSection === "notifications" && (
              <>
                <Card>
                  <CardHeader title="Email Notifications" />
                  <div className="space-y-4 mt-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          Enable Email Notifications
                        </p>
                      </div>
                      <Toggle
                        enabled={settings.notifications.email.enabled}
                        onChange={(v) =>
                          setSettings({
                            ...settings,
                            notifications: {
                              ...settings.notifications,
                              email: { ...settings.notifications.email, enabled: v },
                            },
                          })
                        }
                      />
                    </div>

                    <InputField
                      label="Email Address"
                      type="email"
                      value={settings.notifications.email.address}
                      onChange={(v) =>
                        setSettings({
                          ...settings,
                          notifications: {
                            ...settings.notifications,
                            email: { ...settings.notifications.email, address: v },
                          },
                        })
                      }
                    />

                    <div className="space-y-2">
                      <p className="text-sm font-medium text-gray-900">Notify On:</p>
                      {[
                        { key: "onException", label: "Exception Flagged" },
                        { key: "onApprovalRequired", label: "Approval Required" },
                        { key: "dailySummary", label: "Daily Summary" },
                        { key: "weeklyReport", label: "Weekly Report" },
                      ].map((item) => (
                        <div key={item.key} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={settings.notifications.email[item.key as keyof typeof settings.notifications.email] as boolean}
                            onChange={(e) =>
                              setSettings({
                                ...settings,
                                notifications: {
                                  ...settings.notifications,
                                  email: {
                                    ...settings.notifications.email,
                                    [item.key]: e.target.checked,
                                  },
                                },
                              })
                            }
                            className="rounded border-gray-300 text-[#1A3D5C] focus:ring-[#1A3D5C]"
                          />
                          <label className="text-sm text-gray-700">{item.label}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </>
            )}

            {/* Integrations Section */}
            {activeSection === "integrations" && (
              <>
                <Card>
                  <CardHeader title="Accounting Software" />
                  <div className="space-y-4 mt-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">Xero</p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Last synced: {formatDateTime(settings.integrations.accounting.lastSync || "")}
                        </p>
                      </div>
                      <Badge variant="success">Connected</Badge>
                    </div>

                    <Dropdown
                      label="Sync Frequency"
                      value={settings.integrations.accounting.syncFrequency}
                      onChange={(v) =>
                        setSettings({
                          ...settings,
                          integrations: {
                            ...settings.integrations,
                            accounting: {
                              ...settings.integrations.accounting,
                              syncFrequency: v as "realtime" | "hourly" | "daily",
                            },
                          },
                        })
                      }
                      options={[
                        { value: "realtime", label: "Real-time" },
                        { value: "hourly", label: "Hourly" },
                        { value: "daily", label: "Daily" },
                      ]}
                    />
                  </div>
                </Card>

                <Card>
                  <CardHeader title="n8n Workflow" />
                  <div className="space-y-4 mt-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">Workflow Status</p>
                      </div>
                      <Badge variant="success">Active</Badge>
                    </div>

                    <InputField
                      label="Webhook URL"
                      value={settings.integrations.workflow.webhookUrl}
                      onChange={() => {}}
                      disabled
                    />

                    <InputField
                      label="API Key"
                      value={settings.integrations.workflow.apiKey}
                      onChange={() => {}}
                      disabled
                    />
                  </div>
                </Card>
              </>
            )}

            {/* Users Section */}
            {activeSection === "users" && (
              <Card>
                <CardHeader
                  title="Team Members"
                  subtitle="Manage user access and permissions"
                />
                <div className="mt-4">
                  <UserTable users={settings.users} />
                </div>
                <div className="mt-4">
                  <Button>+ Invite User</Button>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
