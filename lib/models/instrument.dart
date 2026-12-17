import 'component.dart';

class Instrument {
  final String id;
  final String nameEn;
  final String nameAr;
  final String techniqueEn;
  final String techniqueAr;
  final String taglineEn;
  final String taglineAr;
  final String descriptionEn;
  final String descriptionAr;
  final List<String> workflowStepsEn;
  final List<String> workflowStepsAr;
  final List<Component> components;

  Instrument({
    required this.id,
    required this.nameEn,
    required this.nameAr,
    required this.techniqueEn,
    required this.techniqueAr,
    required this.taglineEn,
    required this.taglineAr,
    required this.descriptionEn,
    required this.descriptionAr,
    required this.workflowStepsEn,
    required this.workflowStepsAr,
    required this.components,
  });

  factory Instrument.fromJson(Map<String, dynamic> json) {
    return Instrument(
      id: json['id'] as String,
      nameEn: json['nameEn'] as String,
      nameAr: json['nameAr'] as String,
      techniqueEn: json['techniqueEn'] as String,
      techniqueAr: json['techniqueAr'] as String,
      taglineEn: json['taglineEn'] as String,
      taglineAr: json['taglineAr'] as String,
      descriptionEn: json['descriptionEn'] as String,
      descriptionAr: json['descriptionAr'] as String,
      workflowStepsEn: List<String>.from(json['workflowStepsEn'] ?? []),
      workflowStepsAr: List<String>.from(json['workflowStepsAr'] ?? []),
      components: (json['components'] as List<dynamic>? ?? [])
          .map((c) => Component.fromJson(c as Map<String, dynamic>))
          .toList(),
    );
  }
}
