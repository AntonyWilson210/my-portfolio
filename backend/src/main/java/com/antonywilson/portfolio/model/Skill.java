package com.antonywilson.portfolio.model;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "skills")
public class Skill {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 80)
    private String category;

    @Column(name = "group_icon", length = 40)
    private String groupIcon;

    @Column(name = "group_blurb", length = 300)
    private String groupBlurb;

    @Column(name = "group_order", nullable = false)
    private Integer groupOrder = 0;

    @Column(nullable = false, length = 80)
    private String name;

    @Column(name = "icon_key", length = 40)
    private String iconKey;

    @Column(name = "sort_order", nullable = false)
    private Integer sortOrder = 0;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "skill_used_in", joinColumns = @JoinColumn(name = "skill_id"))
    @Column(name = "usage_label", length = 160)
    @OrderColumn(name = "sort_order")
    private List<String> usedIn = new ArrayList<>();

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getGroupIcon() {
        return groupIcon;
    }

    public void setGroupIcon(String groupIcon) {
        this.groupIcon = groupIcon;
    }

    public String getGroupBlurb() {
        return groupBlurb;
    }

    public void setGroupBlurb(String groupBlurb) {
        this.groupBlurb = groupBlurb;
    }

    public Integer getGroupOrder() {
        return groupOrder;
    }

    public void setGroupOrder(Integer groupOrder) {
        this.groupOrder = groupOrder;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getIconKey() {
        return iconKey;
    }

    public void setIconKey(String iconKey) {
        this.iconKey = iconKey;
    }

    public Integer getSortOrder() {
        return sortOrder;
    }

    public void setSortOrder(Integer sortOrder) {
        this.sortOrder = sortOrder;
    }

    public List<String> getUsedIn() {
        return usedIn;
    }

    public void setUsedIn(List<String> usedIn) {
        this.usedIn = usedIn;
    }
}
