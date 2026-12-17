import 'instrument.dart';

class SubComponent {
  final String id;
  final String parentComponentId;
  final String name;
  final String? technicalName;
  final NormalizedPosition position;
  final NormalizedPosition? zoomTargetPosition;
  final double? zoomLevel;
  final String? image;
  final String description;
  final String function;
  final String howItWorks;
  final List<String> failureModes;
  final String maintenance;
  final String replacementProcedure;
  final List<ReferenceSource> references;
  final bool hasSubComponents;
  final List<SubComponent>? subComponents;

  SubComponent({
    required this.id,
    required this.parentComponentId,
    required this.name,
    this.technicalName,
    required this.position,
    this.zoomTargetPosition,
    this.zoomLevel,
    this.image,
    required this.description,
    required this.function,
    required this.howItWorks,
    required this.failureModes,
    required this.maintenance,
    required this.replacementProcedure,
    required this.references,
    this.hasSubComponents = false,
    this.subComponents,
  });

  factory SubComponent.fromJson(Map<String, dynamic> json) {
    return SubComponent(
      id: json['id'] as String,
      parentComponentId: json['parentComponentId'] as String,
      name: json['name'] as String,
      technicalName: json['technicalName'] as String?,
      position: NormalizedPosition.fromJson(json['position']),
      zoomTargetPosition: json['zoomTargetPosition'] != null
          ? NormalizedPosition.fromJson(json['zoomTargetPosition'])
          : null,
      zoomLevel: (json['zoomLevel'] as num?)?.toDouble(),
      image: json['image'] as String?,
      description: json['description'] as String,
      function: json['function'] as String,
      howItWorks: json['howItWorks'] as String,
      failureModes: List<String>.from(json['failureModes'] ?? []),
      maintenance: json['maintenance'] as String,
      replacementProcedure: json['replacementProcedure'] as String,
      references: (json['references'] as List<dynamic>? ?? [])
          .map((r) => ReferenceSource.fromJson(r as Map<String, dynamic>))
          .toList(),
      hasSubComponents: json['hasSubComponents'] as bool? ?? false,
      subComponents: (json['subComponents'] as List<dynamic>?)
          ?.map((s) => SubComponent.fromJson(s as Map<String, dynamic>))
          .toList(),
    );
  }
}
