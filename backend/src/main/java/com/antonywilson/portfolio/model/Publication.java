package com.antonywilson.portfolio.model;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class Publication {

    @Column(name = "publication_title", length = 200)
    private String title;

    @Column(name = "publication_venue", length = 120)
    private String venue;

    @Column(name = "publication_date", length = 40)
    private String date;

    @Column(name = "publication_kind", length = 80)
    private String kind;

    public Publication() {
    }

    public Publication(String title, String venue, String date, String kind) {
        this.title = title;
        this.venue = venue;
        this.date = date;
        this.kind = kind;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getVenue() {
        return venue;
    }

    public void setVenue(String venue) {
        this.venue = venue;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public String getKind() {
        return kind;
    }

    public void setKind(String kind) {
        this.kind = kind;
    }
}
