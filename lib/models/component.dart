class TroubleshootingEntry {
  final String problem;
  final String? problemAr;
  final List<String> possibleCauses;
  final List<String> consequences;
  final List<String> verificationSteps;

  TroubleshootingEntry({
    required this.problem,
    this.problemAr,
    required this.possibleCauses,
    required this.consequences,
    required this.verificationSteps,
  });

  factory TroubleshootingEntry.fromJson(Map<String, dynamic> json) {
    return TroubleshootingEntry(
      problem: json['problem'] as String,
      problemAr: json['problemAr'] as String?,
      possibleCauses: List<String>.from(json['possibleCauses'] ?? []),
      consequences: List<String>.from(json['consequences'] ?? []),
      verificationSteps: List<String>.from(json['verificationSteps'] ?? []),
    );
  }
}

class InformationSection {
  final String id;
  final String labelEn;
  final String labelAr;
  final String titleEn;
  final String titleAr;
  final String briefEn;
  final String briefAr;
  final String explanationEn;
  final String explanationAr;
  final List<String>? bulletPointsEn;
  final List<String>? bulletPointsAr;
  final List<TroubleshootingEntry>? troubleshooting;
  final List<String>? sources;

  InformationSection({
    required this.id,
    required this.labelEn,
    required this.labelAr,
    required this.titleEn,
    required this.titleAr,
    required this.briefEn,
    required this.briefAr,
    required this.explanationEn,
    required this.explanationAr,
    this.bulletPointsEn,
    this.bulletPointsAr,
    this.troubleshooting,
    this.sources,
  });

  factory InformationSection.fromJson(Map<String, dynamic> json) {
    return InformationSection(
      id: json['id'] as String,
      labelEn: json['labelEn'] as String,
      labelAr: json['labelAr'] as String,
      titleEn: json['titleEn'] as String,
      titleAr: json['titleAr'] as String,
      briefEn: json['briefEn'] as String,
      briefAr: json['briefAr'] as String,
      explanationEn: json['explanationEn'] as String,
      explanationAr: json['explanationAr'] as String,
      bulletPointsEn: json['bulletPointsEn'] != null ? List<String>.from(json['bulletPointsEn']) : null,
      bulletPointsAr: json['bulletPointsAr'] != null ? List<String>.from(json['bulletPointsAr']) : null,
      troubleshooting: (json['troubleshooting'] as List<dynamic>?)
          ?.map((t) => TroubleshootingEntry.fromJson(t as Map<String, dynamic>))
          .toList(),
      sources: json['sources'] != null ? List<String>.from(json['sources']) : null,
    );
  }
}

class Component {
  final String id;
  final String nameEn;
  final String nameAr;
  final String subtitleEn;
  final String subtitleAr;
  final String roleType; // 'core' | 'optional_config'
  final String visualKey;
  final String descriptionEn;
  final String descriptionAr;
  final List<InformationSection> informationSections;
  final List<String>? subComponentIds;
  final String? parentComponentId;

  Component({
    required this.id,
    required this.nameEn,
    required this.nameAr,
    required this.subtitleEn,
    required this.subtitleAr,
    required this.roleType,
    required this.visualKey,
    required this.descriptionEn,
    required this.descriptionAr,
    required this.informationSections,
    this.subComponentIds,
    this.parentComponentId,
  });

  factory Component.fromJson(Map<String, dynamic> json) {
    return Component(
      id: json['id'] as String,
      nameEn: json['nameEn'] as String,
      nameAr: json['nameAr'] as String,
      subtitleEn: json['subtitleEn'] as String,
      subtitleAr: json['subtitleAr'] as String,
      roleType: json['roleType'] as String,
      visualKey: json['visualKey'] as String,
      descriptionEn: json['descriptionEn'] as String,
      descriptionAr: json['descriptionAr'] as String,
      informationSections: (json['informationSections'] as List<dynamic>? ?? [])
          .map((s) => InformationSection.fromJson(s as Map<String, dynamic>))
          .toList(),
      subComponentIds: json['subComponentIds'] != null ? List<String>.from(json['subComponentIds']) : null,
      parentComponentId: json['parentComponentId'] as String?,
    );
  }
}
