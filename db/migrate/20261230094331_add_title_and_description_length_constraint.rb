# frozen_string_literal: true

class AddTitleAndDescriptionLengthConstraint < ActiveRecord::Migration[8.0]
  def change
    add_check_constraint :posts, "LENGTH(title) <= 125"
    add_check_constraint :posts, "LENGTH(description) <= 10000"
  end
end
