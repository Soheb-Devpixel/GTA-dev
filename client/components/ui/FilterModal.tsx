import React, { useEffect, useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "../../theme/Metrics";
import { fetchCharities } from "@/services/charityServices"; // ✅ Reuse your existing service

type FilterModalProps = {
  visible: boolean;
  onClose: () => void;
  onApply?: (filters: {
    categories: string[];
    groupType: string;
    memberSize: string | null;
  }) => void;
  selectedFilters?: {
    categories?: string[];
    groupType?: string;
    memberSize?: string | null;
  };
};

export default function FilterModal({
  visible,
  onClose,
  onApply,
  selectedFilters = {},
}: FilterModalProps) {
  const [activeTab, setActiveTab] = useState<"filters" | "sort">("filters");
  const [groupType, setGroupType] = useState<"All" | "Public" | "Private">("All");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [memberSize, setMemberSize] = useState<string | null>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const [loadingCategories, setLoadingCategories] = useState<boolean>(false);

  // ✅ Fetch categories (campaignType) from backend
  useEffect(() => {
    const loadCategories = async () => {
      try {
        setLoadingCategories(true);
        const data = await fetchCharities(); // ✅ same API as Explore
        const allTypes = data
          .map((c: any) => c.campaignType)
          .filter((t: string) => !!t);
        const uniqueTypes = [...new Set(allTypes)];
        setCategories(uniqueTypes);
      } catch (err: any) {
        console.error("❌ Error fetching categories:", err.message);
      } finally {
        setLoadingCategories(false);
      }
    };

    if (visible) loadCategories();
  }, [visible]);

  // ✅ Restore previously selected filters
  useEffect(() => {
    if (visible && selectedFilters) {
      setGroupType((selectedFilters.groupType as any) || "All");
      setSelectedCategories(selectedFilters.categories || []);
      setMemberSize(selectedFilters.memberSize || null);
    }
  }, [visible, selectedFilters]);

  const toggleCategory = (c: string) =>
    setSelectedCategories((s) =>
      s.includes(c) ? s.filter((x) => x !== c) : [...s, c]
    );

  const clearAll = () => {
    setGroupType("All");
    setSelectedCategories([]);
    setMemberSize(null);
  };

  const apply = () => {
    const filters = { groupType, categories: selectedCategories, memberSize };
    onApply?.(filters);
    onClose();
  };

  const hasSelection =
    groupType !== "All" || selectedCategories.length > 0 || memberSize !== null;

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.container}>
          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.title}>Filter & Sort</Text>
            <View style={styles.headerRight}>
              <TouchableOpacity
                onPress={clearAll}
                disabled={!hasSelection}
                style={[
                  styles.clearBtn,
                  hasSelection ? styles.clearBtnActive : styles.clearBtnDisabled,
                ]}
              >
                <Text
                  style={[
                    styles.clearText,
                    hasSelection && styles.clearTextActive,
                  ]}
                >
                  Clear
                </Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                <MaterialIcons name="close" size={24} color="#111" />
              </TouchableOpacity>
            </View>
          </View>

          {/* TABS */}
          <View style={styles.tabRow}>
            <TouchableOpacity
              style={[styles.tab, activeTab === "filters" && styles.tabActive]}
              onPress={() => setActiveTab("filters")}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === "filters" && styles.tabTextActive,
                ]}
              >
                Filters
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tab, activeTab === "sort" && styles.tabActive]}
              onPress={() => setActiveTab("sort")}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === "sort" && styles.tabTextActive,
                ]}
              >
                Sort By
              </Text>
            </TouchableOpacity>
          </View>

          {/* CONTENT */}
          <ScrollView contentContainerStyle={styles.scroll}>
            {activeTab === "filters" ? (
              <>
                {/* Group Type */}
                <Text style={styles.sectionTitle}>Group Type</Text>
                <View style={styles.row}>
                  {(["All", "Public", "Private"] as const).map((g) => (
                    <TouchableOpacity
                      key={g}
                      style={[
                        styles.chip,
                        groupType === g && styles.chipActive,
                      ]}
                      onPress={() => setGroupType(g)}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          groupType === g && styles.chipTextActive,
                        ]}
                      >
                        {g}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Categories */}
                <Text style={styles.sectionTitle}>Category / Interests</Text>
                {loadingCategories ? (
                  <Text style={{ color: "#999" }}>Loading categories...</Text>
                ) : categories.length === 0 ? (
                  <Text style={{ color: "#999" }}>No categories found</Text>
                ) : (
                  <View style={styles.wrap}>
                    <TouchableOpacity
                      style={[
                        styles.chip,
                        selectedCategories.length === 0 && styles.chipActive,
                      ]}
                      onPress={() => setSelectedCategories([])}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          selectedCategories.length === 0 &&
                            styles.chipTextActive,
                        ]}
                      >
                        All
                      </Text>
                    </TouchableOpacity>

                    {categories.map((c) => {
                      const selected = selectedCategories.includes(c);
                      return (
                        <TouchableOpacity
                          key={c}
                          style={[styles.chip, selected && styles.chipActive]}
                          onPress={() => toggleCategory(c)}
                        >
                          <Text
                            style={[
                              styles.chipText,
                              selected && styles.chipTextActive,
                            ]}
                          >
                            {c}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                )}
              </>
            ) : (
              <>
                <Text style={styles.sectionTitle}>Sort Options</Text>
                <View style={styles.wrap}>
                  <TouchableOpacity style={styles.chip}>
                    <Text style={styles.chipText}>Newest</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.chip}>
                    <Text style={styles.chipText}>Most Funded</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.chip}>
                    <Text style={styles.chipText}>Ending Soon</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </ScrollView>

          {/* FOOTER */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.applyBtn} onPress={apply}>
              <Text style={styles.applyText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}


const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "flex-end",
  },
  container: {
    height: "85%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    overflow: "hidden",
  },
  header: {
    paddingHorizontal: horizontalScale(14),
    paddingVertical: verticalScale(12),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#111",
    flex: 1,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  clearBtn: {
    marginRight: horizontalScale(8),
    paddingHorizontal: horizontalScale(6),
    paddingVertical: verticalScale(4),
  },
  clearBtnActive: {
    opacity: 1,
  },
  clearBtnDisabled: {
    opacity: 0.45,
  },
  closeBtn: {
    padding: horizontalScale(4),
  },
  clearText: {
    color: "#888",
    fontSize: moderateScale(14),
  },
  clearTextActive: {
    color: "#e53935",
    fontWeight: "600",
  },
  tabRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  tab: {
    paddingVertical: verticalScale(10),
    paddingHorizontal: horizontalScale(20),
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: "#e53935",
  },
  tabText: {
    color: "#666",
    fontSize: moderateScale(14),
  },
  tabTextActive: {
    color: "#e53935",
    fontWeight: "600",
  },
  scroll: {
    padding: horizontalScale(14),
    paddingBottom: verticalScale(80),
  },
  sectionTitle: {
    marginTop: verticalScale(8),
    marginBottom: verticalScale(8),
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: "#222",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(8),
  },
  wrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: horizontalScale(8),
  } as any,
  chip: {
    backgroundColor: "#f2f2f2",
    paddingHorizontal: horizontalScale(12),
    paddingVertical: verticalScale(8),
    borderRadius: 20,
    marginRight: horizontalScale(8),
    marginBottom: verticalScale(8),
  },
  chipActive: {
    backgroundColor: "#e53935",
  },
  chipText: {
    color: "#333",
    fontSize: moderateScale(13),
  },
  chipTextActive: {
    color: "#fff",
    fontWeight: "600",
  },
  footer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: horizontalScale(14),
    backgroundColor: "#fff",
  },
  applyBtn: {
    backgroundColor: "#e53935",
    paddingVertical: verticalScale(12),
    borderRadius: 8,
    alignItems: "center",
  },
  applyText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: moderateScale(16),
  },
});
