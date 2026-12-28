"use client";

import React, { useState } from "react";
import type { Destination, EventTypeOption, PropertyPick } from "@/types/navmi";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { HowItWorks } from "./HowItWorks";
import { SelectedWorks } from "./SelectedWorks";
import { FieldGlimpses } from "./FieldGlimpses";
import { VoicesCarousel } from "./VoicesCarousel";
import { ServicesGrid } from "./ServicesGrid";
import { FormatPicker } from "./FormatPicker";
import { CuratedLocales } from "./CuratedLocales";
import { InvestmentPlanner } from "./InvestmentPlanner";
import { TrustAndFaq } from "./TrustAndFaq";
import { PhotoGallery } from "./PhotoGallery";
import { ProposalAndFooter } from "./ProposalAndFooter";
import { ConciergeWidget } from "./ConciergeWidget";
import { InquiryPopupModal } from "./InquiryPopupModal";
import { Reveal } from "./Reveal";

export function NavmiExperience() {
  const [selectedEventType, setSelectedEventType] = useState<EventTypeOption>(
    "Domestic Corporate Offsite"
  );
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [activeDestination, setActiveDestination] =
    useState<Destination | null>(null);

  const jumpToProposal = (eventType?: EventTypeOption, note?: string) => {
    if (eventType) setSelectedEventType(eventType);
    if (note) {
      setNotes(note);
      setSubmitted(false);
    }
    const el = document.getElementById("proposal");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleShortlistProperty = (
    dest: Destination,
    property: PropertyPick,
    eventType: EventTypeOption
  ) => {
    setActiveDestination(null);
    jumpToProposal(
      eventType,
      `Shortlisted property: ${property.name} in ${dest.name} (${property.style}, ${property.rooms}, ${property.rateRange}).`
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A]">
      <Navbar
        onSelectProposal={jumpToProposal}
        onOpenDestination={setActiveDestination}
      />

      <main>
        <Hero onStartPlanning={() => jumpToProposal()} />
        <Reveal>
          <HowItWorks />
        </Reveal>
        <Reveal>
          <SelectedWorks onRequestSimilar={jumpToProposal} />
        </Reveal>
        <Reveal>
          <FieldGlimpses onPlanInspired={jumpToProposal} />
        </Reveal>
        <Reveal>
          <VoicesCarousel />
        </Reveal>
        <Reveal>
          <ServicesGrid onSelectService={jumpToProposal} />
        </Reveal>
        <Reveal>
          <FormatPicker
            selectedEventType={selectedEventType}
            onPickFormat={jumpToProposal}
          />
        </Reveal>
        <Reveal>
          <CuratedLocales
            activeDestination={activeDestination}
            onOpenDestination={setActiveDestination}
            onShortlistProperty={handleShortlistProperty}
          />
        </Reveal>
        <Reveal>
          <InvestmentPlanner onSendEstimate={jumpToProposal} />
        </Reveal>
        <Reveal>
          <TrustAndFaq />
        </Reveal>
        <Reveal>
          <PhotoGallery />
        </Reveal>
        <ProposalAndFooter
          selectedEventType={selectedEventType}
          onChangeEventType={setSelectedEventType}
          notes={notes}
          onChangeNotes={setNotes}
          submitted={submitted}
          onChangeSubmitted={setSubmitted}
          onOpenDestination={setActiveDestination}
        />
      </main>

      <ConciergeWidget
        onJumpToProposal={(note) => jumpToProposal(undefined, note)}
      />

      <InquiryPopupModal
        selectedEventType={selectedEventType}
        onChangeEventType={setSelectedEventType}
      />
    </div>
  );
}
